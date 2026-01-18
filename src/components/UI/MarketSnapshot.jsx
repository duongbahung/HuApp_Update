import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

const MarketSnapshot = ({ item }) => {
    if (!item) return null;

    const { name, price, change_abs, change_pct, currency } = item;

    const isUp = change_abs > 0;
    const isDown = change_abs < 0;

    const textColor = isUp ? 'text-green-600 dark:text-green-400' : isDown ? 'text-red-600 dark:text-red-400' : 'text-slate-500 dark:text-slate-400';
    const bgColor = isUp ? 'bg-green-50 dark:bg-green-900/20' : isDown ? 'bg-red-50 dark:bg-red-900/20' : 'bg-slate-100 dark:bg-slate-800';
    const Icon = isUp ? ArrowUpRight : isDown ? ArrowDownRight : Minus;

    return (
        <div className="card flex flex-col justify-between h-full bg-white dark:bg-slate-800 border-none shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-2">
                <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{name}</h3>
                <span className={`p-1 rounded ${bgColor} ${textColor}`}>
                    <Icon size={16} />
                </span>
            </div>

            <div>
                <div className="text-xl font-bold text-slate-900 dark:text-white">
                    {typeof price === 'number' ? price.toLocaleString() : price}
                    {currency && <span className="text-xs font-normal text-slate-500 ml-1">{currency}</span>}
                </div>

                <div className={`text-xs font-medium mt-1 ${textColor}`}>
                    {change_abs > 0 ? '+' : ''}{change_abs}
                    {change_pct !== undefined && ` (${(change_pct * 100).toFixed(2)}%)`}
                </div>
            </div>
        </div>
    );
};

export default MarketSnapshot;
