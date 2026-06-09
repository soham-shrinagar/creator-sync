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
    `whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive
        ? 'bg-ink text-linen shadow-soft'
        : 'text-ink/58 hover:bg-ink/5 hover:text-ink'
    }`;

  return (
    <nav className="sticky top-0 z-50 px-4 pt-4">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-ink/10 bg-white/72 px-4 py-4 shadow-soft backdrop-blur-xl sm:px-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-4">
            <NavLink to="/feed" className="font-display text-3xl font-semibold tracking-[-0.05em] text-ink">
              Influence<span className="text-clay-500">Match</span>
            </NavLink>

            <div className="hidden items-center gap-2 rounded-full border border-ink/10 bg-linen/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-ink/46 sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-tide-400" />
              {user?.role}
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to} className={linkClass}>
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <div className="text-right">
                <p className="text-[11px] uppercase tracking-[0.24em] text-ink/42">Signed in as</p>
                <p className="text-sm font-semibold capitalize text-ink/72">{user?.role}</p>
              </div>
              <button onClick={handleLogout} className="btn-secondary px-4 py-2.5">
                Log out
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
