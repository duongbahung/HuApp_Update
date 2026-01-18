import React, { useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { Bell, Plus, Trash2, TrendingUp, Zap, X } from 'lucide-react';

const Alerts = () => {
    const { preferences, updatePreference, toggleWatchlistSymbol } = usePreferences();
    const [newSymbol, setNewSymbol] = useState('');

    // Local state for new Alert Rule form
    const [ruleForm, setRuleForm] = useState({ type: 'PRICE', target: 'SJC', condition: '>', value: '' });

    const handleAddSymbol = (e) => {
        e.preventDefault();
        if (newSymbol) {
            toggleWatchlistSymbol(newSymbol.toUpperCase());
            setNewSymbol('');
        }
    };

    const handleAddRule = () => {
        const newRule = {
            id: Date.now(),
            ...ruleForm,
            enabled: true
        };
        const currentRules = preferences.alert_rules || []; // safety check
        updatePreference('alert_rules', [...currentRules, newRule]);
        // Reset value but keep type/target for convenience
        setRuleForm({ ...ruleForm, value: '' });
    };

    const removeRule = (id) => {
        const currentRules = preferences.alert_rules || [];
        updatePreference('alert_rules', currentRules.filter(r => r.id !== id));
    };

    return (
        <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
            <header>
                <h1 className="text-3xl font-serif font-bold text-slate-900 dark:text-white mb-2">Alerts & Watchlist</h1>
                <p className="text-slate-500 dark:text-slate-400">Manage what you track and how you get notified.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* WATCHLIST SECTION */}
                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <TrendingUp className="text-[var(--accent-color)]" /> Watchlist
                        </h2>
                    </div>

                    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-6">
                        <form onSubmit={handleAddSymbol} className="flex gap-2 mb-6">
                            <input
                                type="text"
                                value={newSymbol}
                                onChange={(e) => setNewSymbol(e.target.value)}
                                placeholder="Add Symbol (e.g. BTC, ACB)..."
                                className="flex-1 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 dark:bg-slate-700 outline-none focus:border-[var(--accent-color)]"
                            />
                            <button type="submit" className="btn btn-primary self-stretch">
                                <Plus size={20} />
                            </button>
                        </form>

                        <div className="space-y-2">
                            {preferences.watchlist_symbols.length === 0 && (
                                <p className="text-slate-400 text-center py-4">Your watchlist is empty.</p>
                            )}
                            {preferences.watchlist_symbols.map(symbol => (
                                <div key={symbol} className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-700/50 rounded-md group">
                                    <span className="font-bold font-mono">{symbol}</span>
                                    <button
                                        onClick={() => toggleWatchlistSymbol(symbol)}
                                        className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ALERTS SECTION */}
                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <Bell className="text-[var(--gold-color)]" /> Alert Rules
                        </h2>
                    </div>

                    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-6">
                        {/* Create Rule Form */}
                        <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg mb-6 border border-slate-200 dark:border-slate-700">
                            <h3 className="text-sm font-bold uppercase text-slate-500 mb-3">Create New Rule</h3>
                            <div className="grid grid-cols-2 gap-3 mb-3">
                                <select
                                    className="p-2 rounded border border-slate-200 dark:border-slate-600 dark:bg-slate-700 text-sm"
                                    value={ruleForm.type}
                                    onChange={e => setRuleForm({ ...ruleForm, type: e.target.value })}
                                >
                                    <option value="PRICE">Price Threshold</option>
                                    <option value="NEWS">Important News</option>
                                </select>
                                <select
                                    className="p-2 rounded border border-slate-200 dark:border-slate-600 dark:bg-slate-700 text-sm"
                                    value={ruleForm.target}
                                    onChange={e => setRuleForm({ ...ruleForm, target: e.target.value })}
                                >
                                    {preferences.watchlist_symbols.map(s => <option key={s} value={s}>{s}</option>)}
                                    <option value="ALL_NEWS">All News</option>
                                </select>
                            </div>

                            {ruleForm.type === 'PRICE' && (
                                <div className="flex gap-2 mb-3">
                                    <select
                                        className="p-2 w-20 rounded border border-slate-200 dark:border-slate-600 dark:bg-slate-700 text-sm text-center"
                                        value={ruleForm.condition}
                                        onChange={e => setRuleForm({ ...ruleForm, condition: e.target.value })}
                                    >
                                        <option value=">">Above</option>
                                        <option value="<">Below</option>
                                    </select>
                                    <input
                                        type="number"
                                        placeholder="Value..."
                                        value={ruleForm.value}
                                        onChange={e => setRuleForm({ ...ruleForm, value: e.target.value })}
                                        className="flex-1 p-2 rounded border border-slate-200 dark:border-slate-600 dark:bg-slate-700 text-sm"
                                    />
                                </div>
                            )}

                            <button onClick={handleAddRule} className="w-full btn btn-primary text-sm py-2">
                                Create Alert
                            </button>
                        </div>

                        {/* Rules List */}
                        <div className="space-y-3">
                            {(preferences.alert_rules || []).length === 0 && (
                                <p className="text-slate-400 text-center py-4">No alerts configured.</p>
                            )}
                            {(preferences.alert_rules || []).map(rule => (
                                <div key={rule.id} className="flex items-center justify-between p-3 border border-slate-100 dark:border-slate-700 rounded-md">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2 rounded-full ${rule.type === 'PRICE' ? 'bg-blue-100 text-blue-600' : 'bg-gold-100 text-yellow-600'}`}>
                                            {rule.type === 'PRICE' ? <TrendingUp size={16} /> : <Zap size={16} />}
                                        </div>
                                        <div>
                                            <div className="font-bold text-sm">
                                                {rule.target} {rule.type === 'PRICE' ? `${rule.condition} ${rule.value}` : '(High Impact)'}
                                            </div>
                                            <div className="text-xs text-slate-500">
                                                Notify immediately
                                            </div>
                                        </div>
                                    </div>
                                    <button onClick={() => removeRule(rule.id)} className="text-slate-400 hover:text-red-500">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Alerts;
