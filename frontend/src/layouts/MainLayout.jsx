import React, { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  ChevronLeft,
  Circle,
  Columns2,
  ExternalLink,
  FileCode2,
  Home,
  Image,
  Layers,
  List,
  LogOut,
  Menu as MenuIcon,
  MessageSquare,
  PenSquare,
  Search,
  Settings,
  SlidersHorizontal,
  SquareStack,
  Type,
  User,
  Users,
} from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';

const MORE_ITEMS = [
  { label: 'Multiple Tabs', to: '/more/tabs', icon: Columns2 },
  { label: 'Menu', to: '/more/menu', icon: List },
  { label: 'Autocomplete', to: '/more/autocomplete', icon: Type },
  { label: 'Collapsible Content', to: '/more/collapsible', icon: Layers },
  { label: 'Images', to: '/more/images', icon: Image },
  { label: 'Slider', to: '/more/slider', icon: SlidersHorizontal },
  { label: 'Tooltips', to: '/more/tooltips', icon: MessageSquare },
  { label: 'Popups', to: '/more/popups', icon: SquareStack },
  { label: 'Links', to: '/more/links', icon: ExternalLink },
  { label: 'CSS Properties', to: '/more/css-properties', icon: FileCode2 },
  { label: 'iFrames', to: '/more/iframes', icon: Circle },
];

export default function MainLayout() {
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [employeeOpen, setEmployeeOpen] = useState(
    location.pathname.startsWith('/employee')
  );
  const [moreOpen, setMoreOpen] = useState(location.pathname.startsWith('/more'));
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [loggedOut, setLoggedOut] = useState(false);

  useEffect(() => {
    if (location.pathname.startsWith('/employee')) {
      setEmployeeOpen(true);
    }
    if (location.pathname.startsWith('/more')) {
      setMoreOpen(true);
    }
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleToggleSidebar = () => {
    if (window.innerWidth <= 767) {
      setMobileMenuOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  };

  const handleLogoutConfirm = () => {
    setShowLogoutConfirm(false);
    setLoggedOut(true);
  };

  const handleContinueAsGuest = () => {
    setLoggedOut(false);
  };

  const isHomeActive = location.pathname === '/';
  const isEmployeeActive = location.pathname.startsWith('/employee');
  const isMoreActive = location.pathname.startsWith('/more');

  const wrapperClasses = [
    'magnus-wrapper',
    sidebarCollapsed ? 'sidebar-collapsed' : '',
    mobileMenuOpen ? 'mobile-sidebar-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClasses}>
      {/* Top Header */}
      <header className="magnus-header">
        <Link to="/" className="magnus-logo">
          <strong>Magnus</strong>
        </Link>
        <nav className="magnus-navbar" aria-label="Main Navigation">
          <button
            type="button"
            className="magnus-sidebar-toggle"
            onClick={handleToggleSidebar}
            aria-label="Toggle navigation"
          >
            <MenuIcon size={20} />
          </button>
          <div className="magnus-navbar-right">
            <button
              type="button"
              className="magnus-logout-btn"
              onClick={() => setShowLogoutConfirm(true)}
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile backdrop */}
      <div
        className="magnus-sidebar-backdrop"
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Left Sidebar */}
      <aside className="magnus-sidebar" aria-label="Sidebar Navigation">
        <div className="magnus-user-panel">
          <div className="magnus-user-avatar" aria-hidden="true">
            <User size={24} />
          </div>
          <div className="magnus-user-info">
            <p className="magnus-user-name">Guest User</p>
            <span className="magnus-user-role">
              <span className="magnus-status-dot" />
              User
            </span>
          </div>
        </div>

        <ul className="magnus-sidebar-menu">
          <li className="magnus-menu-header">Main Navigation</li>

          {/* Home */}
          <li className={`magnus-menu-item ${isHomeActive ? 'active' : ''}`}>
            <Link to="/">
              <span className="magnus-menu-label">
                <Home size={16} />
                <span>Home</span>
              </span>
            </Link>
          </li>

          {/* Employee */}
          <li
            className={`magnus-menu-item ${isEmployeeActive ? 'active' : ''} ${
              employeeOpen ? 'menu-open' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => setEmployeeOpen((prev) => !prev)}
              aria-expanded={employeeOpen}
            >
              <span className="magnus-menu-label">
                <Users size={16} />
                <span>Employee</span>
              </span>
              <ChevronLeft size={15} className="magnus-menu-arrow" />
            </button>
            {employeeOpen && (
              <ul className="magnus-treeview-menu">
                <li>
                  <Link
                    to="/employee/create"
                    className={
                      location.pathname === '/employee/create' ||
                      location.pathname.startsWith('/employee/edit/')
                        ? 'active'
                        : ''
                    }
                  >
                    <PenSquare size={14} />
                    <span>Create</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/employee/search"
                    className={location.pathname === '/employee/search' ? 'active' : ''}
                  >
                    <Search size={14} />
                    <span>Search</span>
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* More */}
          <li
            className={`magnus-menu-item ${isMoreActive ? 'active' : ''} ${
              moreOpen ? 'menu-open' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
            >
              <span className="magnus-menu-label">
                <List size={16} />
                <span>More</span>
              </span>
              <ChevronLeft size={15} className="magnus-menu-arrow" />
            </button>
            {moreOpen && (
              <ul className="magnus-treeview-menu">
                {MORE_ITEMS.map((item) => {
                  const IconComponent = item.icon;
                  const active = location.pathname === item.to;
                  return (
                    <li key={item.to}>
                      <Link to={item.to} className={active ? 'active' : ''}>
                        <IconComponent size={13} />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </li>

          {/* Settings - intentionally has NO submenu options and NO settings page */}
          <li className="magnus-menu-item">
            <button
              type="button"
              onClick={(e) => e.preventDefault()}
              title="Settings"
              aria-expanded="false"
            >
              <span className="magnus-menu-label">
                <Settings size={16} />
                <span>Settings</span>
              </span>
            </button>
          </li>
        </ul>
      </aside>

      {/* Main Content Area */}
      <main className="magnus-content-wrapper">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="magnus-footer">
        <strong>Copyright © 2026 JALA Technologies.</strong> All rights reserved.
      </footer>

      {/* Logout Confirmation Modal */}
      <ConfirmModal
        isOpen={showLogoutConfirm}
        title="Logout"
        message="Are you sure you want to logout from the Guest User session?"
        confirmText="Logout"
        cancelText="Cancel"
        confirmVariant="primary"
        onConfirm={handleLogoutConfirm}
        onCancel={() => setShowLogoutConfirm(false)}
      />

      {/* Logged-out Session Overlay (No mandatory login wall) */}
      {loggedOut && (
        <div
          className="modal show d-block"
          role="dialog"
          style={{ backgroundColor: 'rgba(34, 45, 50, 0.85)', zIndex: 1100 }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content" style={{ borderRadius: '3px', borderTop: '3px solid #3c8dbc' }}>
              <div className="modal-body text-center p-4">
                <div
                  className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle"
                  style={{ width: '64px', height: '64px', backgroundColor: '#ecf0f5', color: '#3c8dbc' }}
                >
                  <LogOut size={30} />
                </div>
                <h4 className="mb-2" style={{ color: '#222' }}>
                  You have been logged out
                </h4>
                <p className="text-muted mb-4">
                  Your Guest User session has ended. Click below to return to the Magnus dashboard
                  and continue exploring all modules.
                </p>
                <button
                  type="button"
                  className="btn-magnus btn-magnus-primary px-4"
                  onClick={handleContinueAsGuest}
                >
                  Continue as Guest User
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
