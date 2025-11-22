import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutGrid, BarChart3, FileText, Users, Bell, User, HelpCircle, Menu, X } from 'lucide-react';
import { currentUser } from '../../data/currentUser';

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  roles?: ('individual' | 'organization')[];
}

export const Sidebar: React.FC = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Corporate sidebar navigation
  const navItems: NavItem[] = [
    {
      path: '/app/dashboard',
      label: 'Dashboard',
      icon: <LayoutGrid size={20} />,
    },
    {
      path: '/app/reports',
      label: 'Reports',
      icon: <FileText size={20} />,
    },
    {
      path: '/app/team',
      label: 'Team',
      icon: <Users size={20} />,
      roles: ['organization'],
    },
    {
      path: '/app/notifications',
      label: 'Notifications',
      icon: <Bell size={20} />,
    },
    {
      path: '/app/profile',
      label: 'Profile',
      icon: <User size={20} />,
    },
    {
      path: '/app/help',
      label: 'Help & Support',
      icon: <HelpCircle size={20} />,
    },
  ];

  const filteredNavItems = navItems.filter(
    (item) => !item.roles || item.roles.includes(currentUser.role)
  );

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const NavContent = () => (
    <>
      {/* Logo and Brand Area */}
      <div className="p-6 border-b border-[#E5E9F0]">
        <div className="flex items-center gap-3">
          {/* Logo Icon */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1D4ED8] to-[#06B6D4] flex items-center justify-center shadow-sm">
            <LayoutGrid className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#1E1E2E]">ReportHub</h1>
            <p className="text-xs text-[#64748B] mt-0.5">
              {currentUser.role === 'organization' ? 'Enterprise' : 'Personal'}
            </p>
          </div>
        </div>
        {currentUser.role === 'organization' && (
          <div className="mt-3 px-3 py-2 bg-[#DBEAFE] rounded-lg border border-[#1D4ED8]/20">
            <p className="text-xs font-semibold text-[#1D4ED8] truncate">
              {currentUser.companyName}
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-1">
        {filteredNavItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`group relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                active
                  ? 'bg-[#DBEAFE] text-[#1D4ED8] font-semibold shadow-sm'
                  : 'text-[#64748B] hover:bg-[#F8F9FB] hover:text-[#1E1E2E]'
              }`}
            >
              {/* Active indicator - 3px blue left border */}
              {active && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-[#1D4ED8] rounded-r-full" />
              )}
              <div className={`flex-shrink-0 ${active ? 'text-[#1D4ED8]' : ''}`}>
                {item.icon}
              </div>
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2.5 bg-white rounded-xl shadow-md text-[#1E1E2E] hover:bg-[#F8F9FB] transition-colors"
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-[#1E1E2E] bg-opacity-60 backdrop-blur-sm z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Corporate white theme with right shadow */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-40
          w-72 bg-white shadow-elevated
          transform transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <NavContent />
      </aside>
    </>
  );
};
