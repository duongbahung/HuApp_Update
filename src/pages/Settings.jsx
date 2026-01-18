import React from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { Globe, Bell, Info } from 'lucide-react';

const Settings = () => {
    const { preferences, updatePreference, t } = usePreferences();

    const handleLanguageChange = (lang) => {
        updatePreference('language', lang);
    };

    return (
        <div className="animate-slide-up">
            <div className="page-header">
                <h1>{t('nav_settings')}</h1>
                <p>Personalize your intelligence dashboard</p>
            </div>

            <div className="space-y-6">
                {/* Language Section */}
                <div className="card-glass" style={{ padding: 0 }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 16,
                        padding: 24,
                        borderBottom: '1px solid var(--border-subtle)',
                    }}>
                        <div style={{
                            padding: 12,
                            borderRadius: 'var(--radius-md)',
                            background: 'rgba(99, 102, 241, 0.1)',
                            color: 'var(--accent-secondary)',
                        }}>
                            <Globe size={24} />
                        </div>
                        <div>
                            <h2 style={{ fontSize: 18, fontWeight: 600 }}>Language</h2>
                            <p className="text-muted text-sm">Interface and content language</p>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: 16 }}>
                        <button
                            onClick={() => handleLanguageChange('vi')}
                            className={preferences.language === 'vi' ? 'btn btn-primary' : 'btn btn-secondary'}
                            style={{ justifyContent: 'center' }}
                        >
                            🇻🇳 Tiếng Việt
                        </button>
                        <button
                            onClick={() => handleLanguageChange('en')}
                            className={preferences.language === 'en' ? 'btn btn-primary' : 'btn btn-secondary'}
                            style={{ justifyContent: 'center' }}
                        >
                            🇺🇸 English
                        </button>
                    </div>
                </div>

                {/* Notifications */}
                <div className="card-glass" style={{ padding: 0 }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 16,
                        padding: 24,
                        borderBottom: '1px solid var(--border-subtle)',
                    }}>
                        <div style={{
                            padding: 12,
                            borderRadius: 'var(--radius-md)',
                            background: 'rgba(245, 158, 11, 0.1)',
                            color: '#f59e0b',
                        }}>
                            <Bell size={24} />
                        </div>
                        <div>
                            <h2 style={{ fontSize: 18, fontWeight: 600 }}>Alerts</h2>
                            <p className="text-muted text-sm">Manage real-time notifications</p>
                        </div>
                    </div>

                    <div style={{ padding: 16 }} className="space-y-4">
                        <label className="card" style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            cursor: 'pointer',
                            padding: 16,
                        }}>
                            <span style={{ fontSize: 14, fontWeight: 500 }}>High Impact Moves (&gt;1%)</span>
                            <div style={{
                                width: 44,
                                height: 24,
                                background: 'var(--accent-primary)',
                                borderRadius: 12,
                                position: 'relative',
                            }}>
                                <div style={{
                                    position: 'absolute',
                                    right: 2,
                                    top: 2,
                                    width: 20,
                                    height: 20,
                                    background: 'white',
                                    borderRadius: '50%',
                                    boxShadow: 'var(--shadow-sm)',
                                }} />
                            </div>
                        </label>

                        <label className="card" style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            cursor: 'pointer',
                            padding: 16,
                        }}>
                            <span style={{ fontSize: 14, fontWeight: 500 }}>Central Bank Announcements</span>
                            <div style={{
                                width: 44,
                                height: 24,
                                background: 'var(--accent-primary)',
                                borderRadius: 12,
                                position: 'relative',
                            }}>
                                <div style={{
                                    position: 'absolute',
                                    right: 2,
                                    top: 2,
                                    width: 20,
                                    height: 20,
                                    background: 'white',
                                    borderRadius: '50%',
                                    boxShadow: 'var(--shadow-sm)',
                                }} />
                            </div>
                        </label>
                    </div>
                </div>

                {/* Info */}
                <div className="card" style={{
                    display: 'flex',
                    gap: 16,
                    background: 'rgba(255,255,255,0.02)',
                }}>
                    <Info size={20} className="text-muted" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                        <span style={{
                            fontSize: 10,
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: 1,
                            color: 'var(--text-muted)',
                        }}>Fin.Intel System</span>
                        <p className="text-muted text-sm" style={{ marginTop: 8, lineHeight: 1.6 }}>
                            v2.0 (Premium Build) • Not investment advice. Data aggregated from official public sources.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
