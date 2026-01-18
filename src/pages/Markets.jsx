import React, { useEffect, useState } from 'react';
import { fetchData } from '../services/dataManager';
import { ArrowUp, ArrowDown, Minus, TrendingUp, Table, LayoutList } from 'lucide-react';

const Sparkline = ({ data, color, isUp }) => {
    if (!data || data.length < 2) return null;
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const height = 40;
    const width = 120;

    const points = data.map((val, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - ((val - min) / range) * height; // Invert y for SVG
        return `${x},${y}`;
    }).join(' ');

    return (
        <svg width={width} height={height} className="overflow-visible">
            <polyline
                points={points}
                fill="none"
                stroke={isUp ? '#16a34a' : '#dc2626'}
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
            />
        </svg>
    );
};

const MarketTab = ({ active, label, onClick }) => (
    <button
        onClick={onClick}
        className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${active
            ? 'border-[var(--accent-color)] text-[var(--accent-color)]'
            : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
    >
        {label}
    </button>
);

const Markets = () => {
    const [data, setData] = useState(null);
    const [activeTab, setActiveTab] = useState('Gold');
    const [viewMode, setViewMode] = useState('list'); // 'list' or 'table'

    useEffect(() => {
        fetchData().then(setData);
    }, []);

    if (!data) return <div className="p-8 text-center text-slate-400">Loading Market Data...</div>;

    // Filter Logic
    const getItems = (tab) => {
        switch (tab) {
            case 'Gold': return data.markets.filter(m => m.symbol === 'SJC' || m.symbol.includes('XAU'));
            case 'FX': return data.markets.filter(m => m.symbol.includes('USD') || m.symbol.includes('EUR'));
            case 'Stocks': return data.markets.filter(m => m.symbol === 'VNINDEX' || m.symbol.includes('VN30'));
            case 'Rates': return []; // No rate data in mock yet
            default: return [];
        }
    };

    const items = getItems(activeTab);

    return (
        <div className="space-y-6 animate-fade-in">
            <header>
                <h1 className="text-3xl font-serif font-bold text-slate-900 dark:text-white mb-2">Markets Dashboard</h1>
                <p className="text-slate-500 dark:text-slate-400">Real-time updates on key financial indicators.</p>
            </header>

            {/* Tabs */}
            <div className="border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex">
                    {['Gold', 'FX', 'Stocks', 'Rates'].map(tab => (
                        <MarketTab key={tab} active={activeTab === tab} label={tab} onClick={() => setActiveTab(tab)} />
                    ))}
                </div>

                {/* View Toggle */}
                <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1 mr-2">
                    <button
                        onClick={() => setViewMode('list')}
                        className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-400'}`}
                    >
                        <LayoutList size={18} />
                    </button>
                    <button
                        onClick={() => setViewMode('table')}
                        className={`p-1.5 rounded ${viewMode === 'table' ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-400'}`}
                    >
                        <Table size={18} />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="min-h-[300px]">
                {items.length === 0 ? (
                    <div className="text-center py-20 text-slate-400">
                        <p>No data available for {activeTab}</p>
                    </div>
                ) : (
                    <div className={viewMode === 'list' ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : 'bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden'}>
                        {viewMode === 'table' ? (
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-50 dark:bg-slate-900 text-slate-500 uppercase text-xs">
                                    <tr>
                                        <th className="px-6 py-3">Symbol</th>
                                        <th className="px-6 py-3">Price</th>
                                        <th className="px-6 py-3">Change</th>
                                        <th className="px-6 py-3 text-right">Trend (7d)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                                    {items.map((item, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                                            <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{item.name}</td>
                                            <td className="px-6 py-4">{item.price.toLocaleString()} {item.currency}</td>
                                            <td className={`px-6 py-4 ${item.change_abs > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                {item.change_abs > 0 ? '+' : ''}{item.change_abs} ({item.change_pct}%)
                                            </td>
                                            <td className="px-6 py-4 flex justify-end">
                                                <Sparkline data={item.history} isUp={item.change_abs > 0} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            items.map(item => (
                                <div key={item.id} className="card flex items-center justify-between p-6">
                                    <div>
                                        <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">{item.symbol}</div>
                                        <div className="text-lg font-bold text-slate-900 dark:text-white mb-2">{item.name}</div>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-2xl font-bold">{item.price.toLocaleString()}</span>
                                            <span className="text-xs text-slate-500">{item.currency}</span>
                                        </div>
                                        <div className={`text-sm font-medium mt-1 flex items-center gap-1 ${item.change_abs > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                            {item.change_abs > 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                                            {Math.abs(item.change_abs)} ({item.change_pct}%)
                                        </div>
                                    </div>
                                    <div className="pl-4 border-l border-slate-100 dark:border-slate-700 h-16 flex items-center">
                                        <Sparkline data={item.history} isUp={item.change_abs > 0} />
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Markets;
