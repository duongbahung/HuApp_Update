import React from 'react';
import { Clock, ShieldCheck, Zap, Users, ExternalLink, BadgeCheck, AlertTriangle, ArrowUpRight } from 'lucide-react';

const NewsCard = ({ item }) => {
    const { title, published_at, category, summary_30s, why_it_matters, affected_groups, source, trust_score, impact_score, original_url } = item;

    const date = new Date(published_at).toLocaleDateString('vi-VN', {
        day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
    });

    // Trust Level Logic
    const isOfficial = trust_score >= 90;
    const isReputable = trust_score >= 80 && trust_score < 90;

    // Get the article URL - prefer original_url, fallback to source.url
    const articleUrl = original_url || source?.url || '#';

    // Determine badge color based on category/impact
    const getBadgeColor = (cat) => {
        switch (cat) {
            case 'Policy': return 'badge-blue';
            case 'Gold': return 'badge-gold';
            case 'Global Risk': return 'badge-red';
            default: return 'badge-green';
        }
    };

    return (
        <div className="card group hover:border-glow">
            {/* Header */}
            <div className="flex justify-between items-start mb-5">
                <div className="flex gap-2 items-center flex-wrap">
                    <span className={`badge ${getBadgeColor(category)} bg-opacity-10 border-opacity-20`}>{category}</span>
                    <span className="text-xs text-secondary flex items-center gap-1">
                        <Clock size={12} /> {date}
                    </span>
                    {isOfficial && (
                        <span className="badge badge-blue flex items-center gap-1">
                            <BadgeCheck size={12} /> Official
                        </span>
                    )}
                </div>
            </div>

            {/* Content - Title is now clickable */}
            <a
                href={articleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
            >
                <h3 className="text-xl font-bold mb-3 text-primary group-hover:text-blue-400 transition-colors cursor-pointer hover:underline decoration-blue-400/50 underline-offset-2">
                    {title}
                    <ArrowUpRight size={16} className="inline-block ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
            </a>

            <p className="text-sm mb-6 text-secondary leading-relaxed">
                {summary_30s}
            </p>

            {/* Analysis Section (Darker glass) */}
            <div className="rounded-xl p-4 mb-4 border border-white/5 bg-white/5">
                <div className="mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400 flex items-center gap-2">
                        <Zap size={12} /> Why it matters
                    </span>
                    <ul className="mt-3 space-y-2">
                        {why_it_matters.map((point, idx) => (
                            <li key={idx} className="text-sm flex items-start gap-2 text-gray-300">
                                <span className="mt-1.5 w-1 h-1 rounded-full bg-blue-500 flex-shrink-0" />
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center text-xs pt-3" style={{
                borderTop: '1px solid var(--border-subtle)',
                color: 'var(--text-tertiary)'
            }}>
                <div className="flex items-center gap-2">
                    {isOfficial ? (
                        <ShieldCheck size={14} style={{ color: 'var(--accent-blue)' }} />
                    ) : isReputable ? (
                        <ShieldCheck size={14} style={{ color: 'var(--accent-success)' }} />
                    ) : (
                        <AlertTriangle size={14} style={{ color: 'var(--accent-warning)' }} />
                    )}

                    <span className="font-medium" style={{
                        color: isOfficial ? 'var(--accent-blue-light)' : 'var(--text-secondary)'
                    }}>
                        {source.name}
                    </span>
                    <span>•</span>
                    <span className={`badge ${isOfficial ? 'badge-blue' : isReputable ? 'badge-green' : 'badge-gold'}`}>
                        {trust_score}% Trust
                    </span>
                </div>

                <a
                    href={articleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:bg-blue-500/10"
                    style={{ color: 'var(--accent-blue-light)' }}
                >
                    Đọc chi tiết
                    <ExternalLink size={12} />
                </a>
            </div>
        </div>
    );
};

export default NewsCard;
