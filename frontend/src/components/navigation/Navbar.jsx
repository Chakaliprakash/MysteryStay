import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Menu, X, Sun, Moon } from 'lucide-react';

const NAV_LINKS = [
  { to: '/v1/hotels', label: 'Discover' },
  { to: '/v1/docs/architecture', label: 'Architecture' },
  { to: '/v1/search/algorithms', label: 'DSA Lab' },
  { to: '/v1/bookings/my', label: 'My Bookings' },
];

export const Navbar = () => {
  const { role, activeRolePreset, switchRolePreset } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#14251F] text-[#F8F6F0] border-b border-[#C6A66B]/20 shadow-sm">
      <div className="w-full px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-3">
        {/* Left Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`transition-opacity ${
                location.pathname === item.to ? 'opacity-100 underline underline-offset-4 decoration-[#C6A66B] decoration-2' : 'opacity-85 hover:opacity-100'
              }`}
            >
              {item.label}
            </Link>
          ))}
          {(role === 'ROLE_HOTEL_MANAGER' || role === 'ROLE_ADMIN') && (
            <Link to="/v1/manager/deals" className="opacity-85 hover:opacity-100">Manager</Link>
          )}
          {role === 'ROLE_ADMIN' && (
            <Link to="/v1/admin/hotels" className="opacity-85 hover:opacity-100">Admin</Link>
          )}
        </nav>

        {/* Centered Bold Monogram */}
        <Link to="/" className="flex items-center gap-2 shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-[#C6A66B] text-[#14251F] flex items-center justify-center font-poster text-lg shadow-lg group-hover:scale-105 transition-transform">
            M
          </div>
          <span className="font-poster text-lg tracking-tight hidden sm:inline">MYSTERYSTAY</span>
        </Link>

        {/* Right Controls */}
        <div className="hidden sm:flex items-center gap-2.5">
          <select
            aria-label="Switch persona"
            value={activeRolePreset}
            onChange={(e) => switchRolePreset(e.target.value)}
            className="h-9 px-3 rounded-full text-xs font-bold cursor-pointer focus:outline-none bg-white/15 text-white border border-white/25"
          >
            <option value="CUSTOMER" className="text-black">Traveler</option>
            <option value="HOTEL_MANAGER" className="text-black">Partner</option>
            <option value="ADMIN" className="text-black">Admin</option>
          </select>

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full flex items-center justify-center bg-white/15 hover:bg-white/25 text-white border border-white/25 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            to="/v1/hotels"
            className="h-9 px-5 rounded-full bg-[#C6A66B] text-[#14251F] hover:bg-[#DFCA9E] text-xs font-extrabold uppercase tracking-wider flex items-center shadow-lg transition-colors"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="sm:hidden w-9 h-9 rounded-full flex items-center justify-center bg-white/15 hover:bg-white/25 text-white border border-white/25 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-xl border border-white/25"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-[#0D0D0F] text-white px-6 py-4 space-y-1">
          {NAV_LINKS.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="block py-2 text-sm font-semibold">
              {item.label}
            </Link>
          ))}
          <Link to="/v1/manager/deals" onClick={() => setOpen(false)} className="block py-2 text-sm font-semibold">Manager Deals</Link>
          <Link to="/v1/admin/hotels" onClick={() => setOpen(false)} className="block py-2 text-sm font-semibold">Admin Hotels</Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
