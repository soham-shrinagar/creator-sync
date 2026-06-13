import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import BrandLogo from './BrandLogo';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/feed', label: 'Discover' },
  { to: '/matches', label: 'Matches' },
  { to: '/messages', label: 'Messages' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/profile', label: 'Profile' },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!user) return undefined;

    const fetchUnread = async () => {
      try {
        const { data } = await api.get('/messenger/conversations');
        const all = [...(data.matched || []), ...(data.outreach || [])];
        setUnreadCount(all.reduce((total, conversation) => total + (conversation.unreadCount || 0), 0));
      } catch {
        setUnreadCount(0);
      }
    };

    fetchUnread();
    const timer = window.setInterval(fetchUnread, 30000);
    return () => window.clearInterval(timer);
  }, [user]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const linkClass = ({ isActive }) =>
    `whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-bold transition ${
      isActive
        ? 'bg-ink text-white'
        : 'text-ink/55 hover:bg-ink/5 hover:text-ink'
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-ink/10 bg-white/86 px-4 py-3 backdrop-blur-xl sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <NavLink to="/feed" className="flex items-center gap-2 text-lg font-extrabold text-ink">
          <BrandLogo />
        </NavLink>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-3">
          <div className="flex items-center gap-0.5 overflow-x-auto rounded-full border border-ink/10 bg-white p-1">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={(state) => `${linkClass(state)} relative`}>
                {item.label}
                {item.to === '/messages' && unreadCount > 0 ? (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d64f4f] px-1 text-[10px] font-extrabold text-white">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                ) : null}
              </NavLink>
            ))}
          </div>

          <span className="hidden rounded-full border border-ink/10 bg-white px-2.5 py-1 text-xs font-bold capitalize text-ink/50 lg:inline-flex">
            {user?.role}
          </span>

          <button onClick={handleLogout} className="btn-secondary shrink-0 px-3.5 py-2 text-sm">
            Log out
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
