import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Sidebar from './Sidebar';

const MainLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
    const closeSidebar = () => setIsSidebarOpen(false);

    return (
        <div className="app-layout">
            <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

            <main className="main-content">
                {/* Mobile Header */}
                <header style={{
                    display: 'none',
                    position: 'sticky',
                    top: 0,
                    zIndex: 50,
                    padding: '16px 24px',
                    background: 'rgba(10, 10, 11, 0.9)',
                    backdropFilter: 'blur(12px)',
                    borderBottom: '1px solid var(--border-subtle)',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }} className="mobile-header">
                    <button
                        onClick={toggleSidebar}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--text-primary)',
                            cursor: 'pointer',
                            padding: 8,
                        }}
                    >
                        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                    <span style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        fontSize: 18,
                    }}>FIN MACRO</span>
                    <div style={{ width: 40 }} />
                </header>

                {/* Page Content */}
                <div className="container">
                    <Outlet />
                </div>
            </main>

            {/* Mobile Header Show/Hide */}
            <style>{`
                @media (max-width: 1024px) {
                    .mobile-header { display: flex !important; }
                    .main-content { margin-left: 0 !important; }
                    .sidebar { transform: translateX(-100%); }
                }
            `}</style>
        </div>
    );
};

export default MainLayout;
