import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => (
  <footer className="border-t border-[var(--border-hair)] bg-[var(--bg-secondary)] mt-20">
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
      <div className="md:col-span-5 space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] flex items-center justify-center font-editorial text-base">
            M
          </div>
          <span className="font-editorial text-2xl tracking-tight text-[var(--text-primary)]">MysteryStay</span>
        </div>
        <p className="text-sm text-[var(--text-muted)] max-w-sm leading-relaxed">
          Unlisted five-star hotel inventory released privately to preserve brand rate parity — engineered with pessimistic locking and instant reveal.
        </p>
      </div>

      <div className="md:col-span-3 space-y-2.5 text-sm">
        <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3">Platform</div>
        <Link to="/v1/hotels" className="block text-[var(--text-primary)] hover:text-[var(--accent-primary)]">Hotels API View</Link>
        <Link to="/v1/docs/architecture" className="block text-[var(--text-primary)] hover:text-[var(--accent-primary)]">Architecture</Link>
        <Link to="/v1/search/algorithms" className="block text-[var(--text-primary)] hover:text-[var(--accent-primary)]">DSA Algorithms</Link>
        <Link to="/v1/bookings/my" className="block text-[var(--text-primary)] hover:text-[var(--accent-primary)]">My Bookings</Link>
      </div>

      <div className="md:col-span-4 space-y-2.5 text-sm">
        <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3">Engineering</div>
        <p className="text-[var(--text-muted)]">Java 21 · Spring Boot · MySQL · React · Three.js</p>
        <p className="text-[var(--text-muted)]">Architected by <strong className="text-[var(--text-primary)]">Prakash Chakali</strong></p>
      </div>
    </div>
    <div className="border-t border-[var(--border-hair)] py-5 px-4 sm:px-8 text-center text-xs text-[var(--text-muted)]">
      &copy; {new Date().getFullYear()} MysteryStay. Crafted with precision.
    </div>
  </footer>
);

export default Footer;
