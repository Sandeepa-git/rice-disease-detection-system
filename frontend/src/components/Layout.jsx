import React from 'react';
import { Sprout, LayoutDashboard, Settings, Menu, Bell, User } from 'lucide-react';
import './Layout.css';

const Layout = ({ children }) => {
    return (
        <div className="layout">
            {/* Sidebar */}
            <aside className="sidebar">
                <div className="logo-section">
                    <div className="logo-icon-bg">
                        <Sprout size={24} color="white" />
                    </div>
                    <span className="logo-text">AgriScan AI</span>
                </div>

                <nav className="sidebar-nav">
                    <a href="#" className="nav-item active">
                        <LayoutDashboard size={20} />
                        <span>Diagnosis</span>
                    </a>
                    <a href="#" className="nav-item">
                        <Settings size={20} />
                        <span>Settings</span>
                    </a>
                </nav>

                <div className="sidebar-footer">
                    <div className="user-profile">
                        <div className="avatar">RD</div>
                        <div className="user-info">
                            <span className="user-name">Rice Doctor</span>
                            <span className="user-role">Admin</span>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="main-wrapper">
                <header className="top-header">
                    <button className="menu-btn">
                        <Menu size={24} />
                    </button>
                    <div className="header-title">
                        <h1>Rice Disease Identification System</h1>
                    </div>
                    <div className="header-actions">
                        <button className="icon-btn">
                            <Bell size={20} />
                            <span className="badge"></span>
                        </button>
                        <button className="icon-btn">
                            <User size={20} />
                        </button>
                    </div>
                </header>

                <main className="content-area">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
