import React, { useEffect, useState } from 'react';
import { fetchData } from '../services/dataManager';
import { Clock, GitCommit, ChevronRight } from 'lucide-react';

const Timeline = () => {
    const [chains, setChains] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData().then(data => {
            setChains(data.timeline || []);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
                <div style={{
                    width: 40,
                    height: 40,
                    border: '3px solid rgba(255,255,255,0.1)',
                    borderTopColor: 'var(--accent-primary)',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                }} />
            </div>
        );
    }

    return (
        <div className="animate-slide-up">
            <div className="page-header" style={{ textAlign: 'center' }}>
                <span className="badge badge-info mb-4">Chain of Events</span>
                <h1>Market Causality</h1>
                <p>Tracking cause and effect through the financial ecosystem</p>
            </div>

            <div className="space-y-6">
                {chains.map((chain) => (
                    <div key={chain.id} className="card-glass" style={{ padding: 0 }}>
                        {/* Chain Header */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 16,
                            padding: 24,
                            borderBottom: '1px solid var(--border-subtle)',
                        }}>
                            <div style={{
                                width: 48,
                                height: 48,
                                borderRadius: 'var(--radius-md)',
                                background: 'rgba(99, 102, 241, 0.15)',
                                border: '1px solid rgba(99, 102, 241, 0.3)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--accent-secondary)',
                            }}>
                                <GitCommit size={24} />
                            </div>
                            <div>
                                <span className="badge mb-2" style={{ fontSize: 10 }}>Topic</span>
                                <h2 style={{ fontSize: 20, fontWeight: 700 }}>{chain.topic}</h2>
                            </div>
                        </div>

                        {/* Events */}
                        <div style={{ position: 'relative', padding: '24px 24px 24px 48px' }}>
                            {/* Timeline Line */}
                            <div style={{
                                position: 'absolute',
                                left: 35,
                                top: 0,
                                bottom: 0,
                                width: 2,
                                background: 'linear-gradient(to bottom, var(--accent-secondary), transparent)',
                            }} />

                            <div className="space-y-6">
                                {chain.events.map((event, idx) => (
                                    <div key={idx} style={{ position: 'relative', paddingLeft: 32 }}>
                                        {/* Dot */}
                                        <div style={{
                                            position: 'absolute',
                                            left: -6,
                                            top: 6,
                                            width: 12,
                                            height: 12,
                                            borderRadius: '50%',
                                            background: 'var(--bg-deep)',
                                            border: '2px solid var(--accent-secondary)',
                                        }} />

                                        <div className="card" style={{ padding: 20 }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                                                <span className="badge">{event.type}</span>
                                                <span className="pill">
                                                    <Clock size={12} />
                                                    {new Date(event.time).toLocaleString('vi-VN', {
                                                        hour: '2-digit',
                                                        minute: '2-digit',
                                                        day: 'numeric',
                                                        month: 'short'
                                                    })}
                                                </span>
                                            </div>
                                            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>
                                                {event.title}
                                            </h3>
                                            <p className="text-muted" style={{ fontSize: 14 }}>
                                                {event.short_note}
                                            </p>
                                        </div>
                                    </div>
                                ))}

                                {/* Conclusion */}
                                <div style={{
                                    position: 'relative',
                                    paddingLeft: 32,
                                    paddingTop: 16,
                                }}>
                                    <div style={{
                                        position: 'absolute',
                                        left: -6,
                                        top: 22,
                                        width: 12,
                                        height: 12,
                                        borderRadius: '50%',
                                        background: 'var(--accent-primary)',
                                        boxShadow: '0 0 10px var(--accent-glow)',
                                    }} />

                                    <div style={{
                                        padding: 20,
                                        borderRadius: 'var(--radius-md)',
                                        background: 'rgba(16, 185, 129, 0.08)',
                                        border: '1px solid rgba(16, 185, 129, 0.2)',
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                                            <ChevronRight size={20} style={{ color: 'var(--accent-primary)', marginTop: 2 }} />
                                            <div>
                                                <span style={{
                                                    fontSize: 11,
                                                    fontWeight: 700,
                                                    textTransform: 'uppercase',
                                                    letterSpacing: 1,
                                                    color: 'var(--accent-primary)',
                                                }}>Conclusion</span>
                                                <p style={{ marginTop: 8, fontStyle: 'italic', color: 'rgba(16, 185, 129, 0.9)' }}>
                                                    "{chain.conclusion}"
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Timeline;
