import React, { useEffect, useState, useMemo } from 'react';
import { fetchData } from '../services/dataManager';
import NewsCard from '../components/UI/NewsCard';
import { Filter, Search, Calendar, ShieldCheck } from 'lucide-react';

const CATEGORIES = ['All', 'Policy', 'Gold', 'Macro', 'Real Estate', 'Global Risk'];
const TIME_RANGES = [
    { label: '24h', hours: 24 },
    { label: '7d', hours: 24 * 7 },
    { label: '30d', hours: 24 * 30 },
    { label: 'All', hours: null }
];

const News = () => {
    const [data, setData] = useState([]);
    const [activeCategory, setActiveCategory] = useState('All');
    const [trustThreshold, setTrustThreshold] = useState(60);
    const [timeRange, setTimeRange] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData().then(res => {
            setData(res.news);
            setLoading(false);
        });
    }, []);

    // Filter Logic
    const filteredAndGroupedNews = useMemo(() => {
        const now = new Date().getTime();

        // 1. Filter
        const filtered = data.filter(item => {
            // Category
            if (activeCategory !== 'All' && item.category !== activeCategory) return false;

            // Trust Score
            if (item.trust_score < trustThreshold) return false;

            // Time Range
            if (timeRange !== 'All') {
                const rangeConfig = TIME_RANGES.find(r => r.label === timeRange);
                if (rangeConfig && rangeConfig.hours) {
                    const itemTime = new Date(item.published_at).getTime();
                    const hoursDiff = (now - itemTime) / (1000 * 60 * 60);
                    if (hoursDiff > rangeConfig.hours) return false;
                }
            }

            // Search
            if (searchQuery) {
                const query = searchQuery.toLowerCase();
                return item.title.toLowerCase().includes(query) || item.summary_30s.toLowerCase().includes(query);
            }

            return true;
        });

        // 2. Sort
        filtered.sort((a, b) => new Date(b.published_at) - new Date(a.published_at));

        // 3. Group by Day
        const groups = {};
        filtered.forEach(item => {
            const dateKey = new Date(item.published_at).toLocaleDateString('en-US', {
                weekday: 'long', month: 'short', day: 'numeric', year: 'numeric'
            });
            if (!groups[dateKey]) groups[dateKey] = [];
            groups[dateKey].push(item);
        });

        return groups;
    }, [data, activeCategory, trustThreshold, timeRange, searchQuery]);

    return (
        <div className="space-y-6 animate-fade-in pb-20">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-slate-900 dark:text-white mb-2">News Feed</h1>
                    <p className="text-slate-500 dark:text-slate-400">Curated updates with impact analysis.</p>
                </div>

                <div className="w-full md:w-64 relative">
                    <input
                        type="text"
                        placeholder="Search news..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]"
                    />
                    <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
                </div>
            </header>

            {/* Control Bar */}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 space-y-4">

                {/* Categories */}
                <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap border ${activeCategory === cat
                                ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900'
                                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-600'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="flex flex-col md:flex-row gap-6 border-t border-slate-100 dark:border-slate-700 pt-4">
                    {/* Trust Slider */}
                    <div className="flex-1">
                        <label className="flex items-center justify-between text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            <span className="flex items-center gap-2"><ShieldCheck size={16} /> Min Trust Score</span>
                            <span className="bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded text-xs">{trustThreshold}%</span>
                        </label>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            step="5"
                            value={trustThreshold}
                            onChange={(e) => setTrustThreshold(parseInt(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700 accent-[var(--accent-color)]"
                        />
                        <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                            <span>Any</span>
                            <span>Verified Only (90+)</span>
                        </div>
                    </div>

                    {/* Time Range */}
                    <div className="flex-shrink-0">
                        <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            <Calendar size={16} /> Time Range
                        </label>
                        <div className="flex bg-slate-100 dark:bg-slate-900 rounded-lg p-1">
                            {TIME_RANGES.map(range => (
                                <button
                                    key={range.label}
                                    onClick={() => setTimeRange(range.label)}
                                    className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${timeRange === range.label
                                        ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white'
                                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-300'
                                        }`}
                                >
                                    {range.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Grouped Feed List */}
            <div>
                {loading ? (
                    <p className="text-center text-slate-400 py-10">Loading news...</p>
                ) : Object.keys(filteredAndGroupedNews).length > 0 ? (
                    Object.entries(filteredAndGroupedNews).map(([date, items]) => (
                        <div key={date} className="mb-8">
                            <h3 className="sticky top-0 bg-[var(--bg-primary)] z-10 py-3 text-sm font-bold text-slate-500 uppercase tracking-wider border-b border-dashed border-slate-300 dark:border-slate-700 mb-4">
                                {date}
                            </h3>
                            <div className="grid gap-6">
                                {items.map(item => <NewsCard key={item.id} item={item} />)}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-dashed border-slate-300 dark:border-slate-700">
                        <p className="text-slate-500 mb-2">No stories match your filters.</p>
                        <button
                            onClick={() => { setTrustThreshold(0); setTimeRange('All'); setActiveCategory('All'); setSearchQuery(''); }}
                            className="text-sm text-[var(--accent-color)] font-medium hover:underline"
                        >
                            Reset all filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default News;
