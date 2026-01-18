import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BarChart3, Newspaper, History, Settings, ScrollText, Bell } from 'lucide-react';
import { usePreferences } from '../../context/PreferencesContext';

const Sidebar = ({ isOpen, onClose }) => {
    const { t } = usePreferences();

    const NAV_ITEMS = [
        { path: '/', label: t('nav_brief'), icon: LayoutDashboard },
        { path: '/markets', label: t('nav_markets'), icon: BarChart3 },
        { path: '/news', label: t('nav_news'), icon: Newspaper },
        { path: '/timeline', label: t('nav_timeline'), icon: History },
        { path: '/sources', label: t('nav_sources'), icon: ScrollText },
        { path: '/settings', label: t('nav_settings'), icon: Settings },
    ];

    return (
        <>
            <aside className="sidebar" style={{
                transform: isOpen ? 'translateX(0)' : undefined,
            }}>
                {/* Brand */}
                <div className="sidebar-brand">
                    <h1>FIN.INTEL</h1>
                    <span>Vietnam Macro View</span>
                </div>

                {/* Navigation */}
                <nav style={{ flex: 1 }}>
                    <ul className="nav-list">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.path} className="nav-item">
                                <NavLink
                                    to={item.path}
                                    onClick={() => window.innerWidth < 1024 && onClose?.()}
                                    className={({ isActive }) => isActive ? 'active' : ''}
                                >
                                    <item.icon />
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Status Footer */}
                <div className="sidebar-status">
                    <p>
                        <span className="status-dot"></span>
                        <strong>System Active</strong>
                    </p>
                    <p style={{ marginTop: 4 }}>
                        Last sync: {new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                </div>
            </aside>

            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    onClick={onClose}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: 'rgba(0,0,0,0.7)',
                        backdropFilter: 'blur(4px)',
                        zIndex: 90,
                    }}
                />
            )}
        </>
    );
};

export default Sidebar;
