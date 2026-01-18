import React, { useState } from 'react';
import NewsCard from '../components/UI/NewsCard';
import { Save, RefreshCw, FileJson, Layout } from 'lucide-react';

const DEFAULT_NEWS_ITEM = {
    id: 'preview_1',
    title: "Sample Headline: Global Gold Demand Reaches Record High",
    published_at: new Date().toISOString(),
    category: "Gold",
    summary_30s: "Central banks continue hoarding gold amid geopolitical uncertainty, pushing prices to new resistance levels.",
    why_it_matters: [
        "Supports long-term gold price stability.",
        "Indicates deeper distrust in fiat currencies."
    ],
    affected_groups: ["Investors", "Central Banks"],
    impact_score: 75,
    trust_score: 95,
    tags: ["Gold", "Reserves", "Economy"],
    source: { name: "World Gold Council", url: "https://gold.org" },
    original_url: "https://gold.org/reports"
};

const Admin = () => {
    const [formMode, setFormMode] = useState('form'); // 'form' or 'json'
    const [previewItem, setPreviewItem] = useState(DEFAULT_NEWS_ITEM);
    const [jsonInput, setJsonInput] = useState(JSON.stringify(DEFAULT_NEWS_ITEM, null, 2));

    const handleJsonChange = (e) => {
        const val = e.target.value;
        setJsonInput(val);
        try {
            const parsed = JSON.parse(val);
            setPreviewItem({ ...DEFAULT_NEWS_ITEM, ...parsed });
        } catch (err) {
            // Invalid JSON, don't update preview yet
        }
    };

    const handleFieldChange = (field, value) => {
        const updated = { ...previewItem, [field]: value };
        setPreviewItem(updated);
        setJsonInput(JSON.stringify(updated, null, 2));
    };

    const handleNestedChange = (parent, field, value) => {
        const updated = { ...previewItem, [parent]: { ...previewItem[parent], [field]: value } };
        setPreviewItem(updated);
        setJsonInput(JSON.stringify(updated, null, 2));
    };

    const handleArrayChange = (field, value) => {
        // Expecting comma separated string for form input
        const arr = value.split(',').map(s => s.trim()).filter(s => s);
        const updated = { ...previewItem, [field]: arr };
        setPreviewItem(updated);
        setJsonInput(JSON.stringify(updated, null, 2));
    };

    return (
        <div className="space-y-6 animate-fade-in pb-20">
            <header className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-slate-900 dark:text-white">News Studio</h1>
                    <p className="text-slate-500 dark:text-slate-400">Content Entry & Preview System</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setFormMode('form')}
                        className={`p-2 rounded ${formMode === 'form' ? 'bg-[var(--accent-color)] text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}
                    >
                        <Layout size={20} />
                    </button>
                    <button
                        onClick={() => setFormMode('json')}
                        className={`p-2 rounded ${formMode === 'json' ? 'bg-[var(--accent-color)] text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}
                    >
                        <FileJson size={20} />
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* EDITOR COLUMN */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
                        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                            {formMode === 'form' ? 'Editor' : 'JSON Input'}
                        </h2>

                        {formMode === 'json' ? (
                            <textarea
                                value={jsonInput}
                                onChange={handleJsonChange}
                                className="w-full h-[600px] font-mono text-xs p-4 bg-slate-900 text-green-400 rounded-lg focus:outline-none"
                            />
                        ) : (
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Title</label>
                                    <input
                                        type="text"
                                        className="input w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600"
                                        value={previewItem.title}
                                        onChange={e => handleFieldChange('title', e.target.value)}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Category</label>
                                        <select
                                            className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600"
                                            value={previewItem.category}
                                            onChange={e => handleFieldChange('category', e.target.value)}
                                        >
                                            {['Gold', 'FX', 'Stocks', 'Rates', 'Policy', 'RealEstate', 'GlobalRisk', 'Tech-AI', 'Health'].map(c => (
                                                <option key={c} value={c}>{c}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Published At</label>
                                        <input
                                            type="datetime-local"
                                            className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600"
                                            value={previewItem.published_at ? new Date(previewItem.published_at).toISOString().slice(0, 16) : ''}
                                            onChange={e => handleFieldChange('published_at', new Date(e.target.value).toISOString())}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Summary (30s)</label>
                                    <textarea
                                        rows={3}
                                        className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600"
                                        value={previewItem.summary_30s}
                                        onChange={e => handleFieldChange('summary_30s', e.target.value)}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Trust Score (0-100)</label>
                                        <input
                                            type="number"
                                            className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600"
                                            value={previewItem.trust_score}
                                            onChange={e => handleFieldChange('trust_score', parseInt(e.target.value))}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Impact Score (0-100)</label>
                                        <input
                                            type="number"
                                            className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600"
                                            value={previewItem.impact_score}
                                            onChange={e => handleFieldChange('impact_score', parseInt(e.target.value))}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Source Name</label>
                                    <input
                                        type="text"
                                        className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600"
                                        value={previewItem.source.name}
                                        onChange={e => handleNestedChange('source', 'name', e.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Why It Matters (comma sep)</label>
                                    <input
                                        type="text"
                                        className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600"
                                        value={previewItem.why_it_matters.join(', ')}
                                        onChange={e => handleArrayChange('why_it_matters', e.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Affected Groups (comma sep)</label>
                                    <input
                                        type="text"
                                        className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600"
                                        value={previewItem.affected_groups.join(', ')}
                                        onChange={e => handleArrayChange('affected_groups', e.target.value)}
                                    />
                                </div>

                                <button className="w-full btn btn-primary mt-4 flex justify-center items-center gap-2">
                                    <Save size={18} /> Save to Database (Mock)
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* PREVIEW COLUMN */}
                <div className="space-y-6">
                    <div className="sticky top-6">
                        <h2 className="font-bold text-lg mb-4 text-slate-500 uppercase tracking-widest">Live Preview</h2>
                        <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 p-4 rounded-xl">
                            <NewsCard item={previewItem} />
                        </div>

                        <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-sm text-blue-800 dark:text-blue-300">
                            <h3 className="font-bold mb-2 flex items-center gap-2">
                                <RefreshCw size={16} /> AI Validation
                            </h3>
                            <ul className="space-y-1 list-disc list-inside">
                                <li>Trust Score {previewItem.trust_score >= 90 ? 'meets' : 'below'} Official threshold (90).</li>
                                <li>Impact Score meets High Impact threshold: {previewItem.impact_score > 70 ? 'YES' : 'NO'}.</li>
                                <li>Summary length: {previewItem.summary_30s.length} chars (Target &lt; 200).</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin;
