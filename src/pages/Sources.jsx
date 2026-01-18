import React from 'react';
import { ShieldCheck, CheckCircle2, ExternalLink, Globe } from 'lucide-react';

const SOURCES = [
    { name: 'State Bank of Vietnam', url: 'https://sbv.gov.vn', type: 'Official', trust: 98, desc: 'Central bank monetary policy and exchange rates.' },
    { name: 'General Statistics Office', url: 'https://gso.gov.vn', type: 'Official', trust: 96, desc: 'Official GDP, CPI, and trade data.' },
    { name: 'Ministry of Finance', url: 'https://mof.gov.vn', type: 'Official', trust: 95, desc: 'Fiscal policy and tax regulations.' },
    { name: 'VnExpress', url: 'https://vnexpress.net', type: 'Press', trust: 88, desc: 'Top-tier mainstream news outlet.' },
    { name: 'Bloomberg', url: 'https://bloomberg.com', type: 'Press', trust: 85, desc: 'International financial news.' },
];

const SourceCard = ({ source }) => {
    const isOfficial = source.type === 'Official';

    return (
        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', gap: 20 }}>
                <div style={{
                    padding: 12,
                    borderRadius: 'var(--radius-md)',
                    background: isOfficial ? 'rgba(99, 102, 241, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                    color: isOfficial ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                }}>
                    {isOfficial ? <ShieldCheck size={24} /> : <Globe size={24} />}
                </div>

                <div>
                    <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
                        {source.name}
                        {isOfficial && <CheckCircle2 size={16} style={{ color: 'var(--accent-secondary)' }} />}
                    </h3>
                    <p className="text-muted" style={{ fontSize: 14, marginBottom: 16 }}>{source.desc}</p>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                        <span className={isOfficial ? 'badge badge-info' : 'badge badge-success'}>
                            {source.type}
                        </span>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{
                                width: 80,
                                height: 6,
                                background: 'var(--border-subtle)',
                                borderRadius: 3,
                                overflow: 'hidden',
                            }}>
                                <div style={{
                                    width: `${source.trust}%`,
                                    height: '100%',
                                    background: 'var(--accent-primary)',
                                    borderRadius: 3,
                                }} />
                            </div>
                            <span className="text-muted" style={{ fontSize: 12, fontFamily: 'monospace' }}>
                                {source.trust}/100
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
                style={{ padding: 8 }}
            >
                <ExternalLink size={18} />
            </a>
        </div>
    );
};

const Sources = () => {
    return (
        <div className="animate-slide-up">
            <div className="page-header">
                <h1>Data Sources</h1>
                <p>Verified, high-trust sources powering your intelligence feed</p>
            </div>

            {/* Trust Matrix */}
            <div className="grid-3 mb-8">
                <div className="stat-card" style={{ borderTop: '3px solid var(--accent-secondary)' }}>
                    <div className="value font-mono">90+</div>
                    <div className="label">Official Data</div>
                    <p className="text-muted text-sm">Central Banks, Government Ministries</p>
                </div>
                <div className="stat-card" style={{ borderTop: '3px solid var(--accent-primary)' }}>
                    <div className="value font-mono">80+</div>
                    <div className="label">Verified Press</div>
                    <p className="text-muted text-sm">Bloomberg, Reuters, VnExpress</p>
                </div>
                <div className="stat-card" style={{ borderTop: '3px solid #ef4444', opacity: 0.6 }}>
                    <div className="value font-mono">&lt;60</div>
                    <div className="label">Unverified</div>
                    <p className="text-muted text-sm">Auto-filtered from feed</p>
                </div>
            </div>

            <div className="section-header">
                <h2>Active Connections</h2>
            </div>

            <div className="space-y-4">
                {SOURCES.map(source => (
                    <SourceCard key={source.name} source={source} />
                ))}
            </div>
        </div>
    );
};

export default Sources;
