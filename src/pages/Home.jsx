import React, { useEffect, useState } from 'react';
import { fetchData } from '../services/dataManager';
import { TrendingUp, TrendingDown, Clock, Zap, ArrowRight, Calendar, RefreshCw } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { Link } from 'react-router-dom';

// Helper function to format relative time
const timeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);

    if (seconds < 60) return 'Vừa xong';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} phút trước`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} giờ trước`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)} ngày trước`;
    return date.toLocaleDateString('vi-VN');
};

const Home = () => {
    const { t } = usePreferences();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [lastUpdate, setLastUpdate] = useState(null);

    const loadData = async () => {
        setLoading(true);
        const response = await fetchData();
        setData(response);
        setLastUpdate(new Date());
        setLoading(false);
    };

    useEffect(() => {
        loadData();
    }, []);

    if (loading && !data) {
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
                <style>{`@keyframes spin { to { transform: rotate(360deg); }}`}</style>
            </div>
        );
    }

    const todayDate = new Date().toLocaleDateString('vi-VN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const markets = data?.markets?.slice(0, 4) || [];
    const news = data?.news?.slice(0, 5) || [];

    return (
        <div className="animate-slide-up">
            {/* Page Header */}
            <div className="page-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                    <span className="badge badge-success">
                        <span style={{
                            width: 6,
                            height: 6,
                            background: 'currentColor',
                            borderRadius: '50%',
                            animation: 'pulse 2s infinite'
                        }}></span>
                        Live
                    </span>
                    <span className="pill">
                        <Calendar size={12} />
                        {todayDate}
                    </span>
                    {lastUpdate && (
                        <span className="pill" style={{ marginLeft: 'auto' }}>
                            <Clock size={12} />
                            Cập nhật: {lastUpdate.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    )}
                </div>
                <h1>{t('nav_brief')}</h1>
                <p>Thông tin tài chính & thị trường Việt Nam theo thời gian thực</p>
            </div>

            {/* Market Stats Grid */}
            <div className="section-header">
                <h2>Thị trường Hôm nay</h2>
                <button
                    onClick={loadData}
                    className="btn btn-ghost"
                    style={{ padding: '8px 12px', fontSize: 13 }}
                    disabled={loading}
                >
                    <RefreshCw size={14} style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
                    Làm mới
                </button>
            </div>

            <div className="grid-4 stagger" style={{ marginBottom: 32 }}>
                {markets.map((market, idx) => {
                    const isUp = market.change_pct >= 0;
                    return (
                        <div key={idx} className="stat-card animate-slide-up" style={{ animationDelay: `${idx * 50}ms` }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                                <div className="label">{market.name}</div>
                                {market.isLive && (
                                    <span style={{
                                        fontSize: 9,
                                        color: 'var(--accent-primary)',
                                        textTransform: 'uppercase',
                                        letterSpacing: 1
                                    }}>Live</span>
                                )}
                                {market.isMock && (
                                    <span style={{
                                        fontSize: 9,
                                        color: 'var(--text-muted)',
                                        textTransform: 'uppercase',
                                        letterSpacing: 1
                                    }}>Demo</span>
                                )}
                            </div>
                            <div className="value font-mono">
                                {typeof market.price === 'number'
                                    ? market.price.toLocaleString('vi-VN')
                                    : market.price
                                }
                            </div>
                            <div className={`change ${isUp ? 'positive' : 'negative'}`}>
                                {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                                {isUp ? '+' : ''}{(market.change_pct * 100).toFixed(2)}%
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* News Feed */}
            <div className="section-header" style={{ marginTop: 48 }}>
                <h2>Tin tức Quan trọng</h2>
                <Link to="/news">Xem tất cả →</Link>
            </div>

            <div className="card-glass">
                <div className="divide-y">
                    {news.map((item, idx) => (
                        <div key={idx} className="feed-item" style={{ animationDelay: `${idx * 80}ms` }}>
                            <div className="feed-date">
                                <span className="month">
                                    {new Date(item.published_at).toLocaleString('vi-VN', { month: 'short' })}
                                </span>
                                <span className="day">
                                    {new Date(item.published_at).getDate()}
                                </span>
                            </div>

                            <div className="feed-content">
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                                    <span className="badge">{item.category}</span>
                                    {item.impact_score > 80 && (
                                        <span className="badge badge-warning">
                                            <Zap size={10} />
                                            High Impact
                                        </span>
                                    )}
                                    <span className="text-muted" style={{ fontSize: 11, marginLeft: 'auto' }}>
                                        {timeAgo(item.published_at)}
                                    </span>
                                </div>
                                <h3>{item.title}</h3>
                                <p>{item.summary_30s}</p>
                                <div className="feed-meta">
                                    <span className="pill">
                                        Trust: {item.trust_score}/100
                                    </span>
                                    <span className="text-muted text-xs">
                                        {item.source?.name}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 24, borderTop: '1px solid var(--border-subtle)', marginTop: 24 }}>
                    <Link to="/news" className="btn btn-secondary">
                        Xem thêm tin tức
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Home;
