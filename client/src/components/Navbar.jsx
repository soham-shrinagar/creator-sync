import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/feed', label: 'Discover' },
  { to: '/matches', label: 'Matches' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/profile', label: 'Profile' },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const linkClass = ({ isActive }) =>
    `whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-ink text-linen'
        : 'text-ink/55 hover:bg-ink/5 hover:text-ink'
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-ink/8 bg-linen/80 px-5 py-3 backdrop-blur-xl sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <NavLink to="/feed" className="font-display text-2xl font-semibold tracking-[-0.04em] text-ink">
          Creator<span className="text-clay-500">Sync</span>
        </NavLink>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-3">
          <div className="flex items-center gap-0.5 overflow-x-auto">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </div>

          <span className="hidden rounded-full border border-ink/8 bg-white/70 px-2.5 py-1 text-xs font-medium capitalize text-ink/50 lg:inline-flex">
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
