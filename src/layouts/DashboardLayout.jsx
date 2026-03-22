import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import {
  LayoutDashboard, Briefcase, Users, UserCheck, GraduationCap,
  Bell, Sun, Moon, Menu, X, LogOut, Settings, Search,
  Scale, Shield, BookOpen, MessageSquare, AlertTriangle, User,
  PlusCircle, Home, Bot, ChevronDown
} from 'lucide-react';

const navConfigs = {
  advocate: [
    { to: '/advocate', icon: LayoutDashboard, label: 'Dashboard', end: true },
    { to: '/advocate/cases', icon: Briefcase, label: 'Cases', badge: '5' },
    { to: '/advocate/clients', icon: Users, label: 'Clients' },
    { to: '/advocate/team', icon: UserCheck, label: 'Team' },
  ],
  student: [
    { to: '/student', icon: LayoutDashboard, label: 'Dashboard', end: true },
    { to: '/student/cases', icon: BookOpen, label: 'Assigned Cases', badge: '3' },
    { to: '/student/analysis', icon: Bot, label: 'AI Assistant' },
    { to: '/student/achievements', icon: GraduationCap, label: 'Achievements' },
  ],
  client: [
    { to: '/client', icon: Home, label: 'Dashboard', end: true },
    { to: '/client/new-case', icon: PlusCircle, label: 'New Case' },
    { to: '/client/cases', icon: Briefcase, label: 'My Cases', badge: '2' },
    { to: '/client/chat', icon: MessageSquare, label: 'Messages' },
    { to: '/client/profile', icon: User, label: 'Profile' },
  ]
};

const roleLabels = { advocate: 'Advocate', student: 'Law Student', client: 'Client' };

const userInfo = {
  advocate: { name: 'Adv. Raghav Mehta', initials: 'RM' },
  student: { name: 'Ishaan Reddy', initials: 'IR' },
  client: { name: 'Anita Desai', initials: 'AD' },
};

export default function DashboardLayout({ role, children }) {
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const nav = navConfigs[role] || navConfigs.client;
  const user = userInfo[role] || userInfo.client;

  const currentPage = nav.find(n => {
    if (n.end) return location.pathname === n.to;
    return location.pathname.startsWith(n.to);
  });

  return (
    <div className="app-layout">
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}
        style={{ position:'fixed',inset:0,background:'rgba(0,0,0,0.4)',zIndex:99,display:'block' }} />}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-icon"><Scale size={18} /></div>
          <div className="logo-text">Lex<span>Sphere</span></div>
        </div>
        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Main Menu</div>
          {nav.map(item => (
            <NavLink key={item.to} to={item.to} end={item.end}
              className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}>
              <item.icon size={18} />
              <span>{item.label}</span>
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </NavLink>
          ))}
          <div className="sidebar-section-label" style={{ marginTop: 12 }}>Quick Links</div>
          <NavLink to="/" className="sidebar-nav-item" onClick={() => setSidebarOpen(false)}>
            <Shield size={18} /><span>Switch Role</span>
          </NavLink>
        </nav>
        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-user-avatar">{user.initials}</div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{user.name}</div>
              <div className="sidebar-user-role">{roleLabels[role]}</div>
            </div>
            <ChevronDown size={14} style={{ color: 'rgba(255,255,255,0.3)' }} />
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu-btn" onClick={() => setSidebarOpen(true)}>
              <Menu size={20} />
            </button>
            <div className="topbar-breadcrumb">
              LexSphere / <span>{currentPage?.label || 'Dashboard'}</span>
            </div>
          </div>
          <div className="topbar-right">
            <button className="topbar-icon-btn" title="Search">
              <Search size={18} />
            </button>
            <button className="topbar-icon-btn" title="Notifications">
              <Bell size={18} />
              <span className="badge-dot" />
            </button>
            <button className="theme-toggle" onClick={toggleTheme}
              title={theme === 'light' ? 'Dark mode' : 'Light mode'}>
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>
        </header>
        <div className="page-content">
          {children}
        </div>
      </main>

      {role === 'client' && (
        <button className="emergency-fab" title="Emergency Help">
          <AlertTriangle size={22} />
        </button>
      )}
    </div>
  );
}
