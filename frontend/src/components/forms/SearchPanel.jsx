import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users } from 'lucide-react';

export const SearchPanel = ({ className = '', initialValues = {} }) => {
  const navigate = useNavigate();
  const [destination, setDestination] = useState(initialValues.city || '');
  const [checkIn, setCheckIn] = useState(initialValues.checkIn || '');
  const [checkOut, setCheckOut] = useState(initialValues.checkOut || '');
  const [guests, setGuests] = useState(initialValues.guests || 2);
  const [rooms, setRooms] = useState(initialValues.rooms || 1);
  const [maxBudget, setMaxBudget] = useState(initialValues.maxBudget || 18000);
  const [showSuggest, setShowSuggest] = useState(false);

  const DESTINATIONS = [
    { city: 'Goa', state: 'North & South', tag: 'Coastal Villas' },
    { city: 'Mumbai', state: 'Maharashtra', tag: 'Sky Suites' },
    { city: 'Bangalore', state: 'Karnataka', tag: 'Garden Estates' },
    { city: 'Delhi', state: 'NCR', tag: 'Heritage Luxury' },
  ];

  const handleSearch = (e) => {
    e?.preventDefault();
    const query = new URLSearchParams();
    if (destination) query.append('city', destination);
    if (checkIn) query.append('checkIn', checkIn);
    if (checkOut) query.append('checkOut', checkOut);
    if (guests) query.append('guests', guests);
    if (rooms) query.append('rooms', rooms);
    if (maxBudget) query.append('maxPrice', maxBudget);
    navigate(`/v1/hotels?${query.toString()}`);
  };

  return (
    <div className={`rounded-3xl bg-[var(--surface-card)]/95 backdrop-blur-xl border border-[var(--border-hair)] shadow-2xl p-2.5 sm:p-3 ${className}`}>
      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-stretch">
        {/* Destination */}
        <div className="md:col-span-4 relative">
          <div className="h-full flex items-center gap-3 px-4 py-2.5 bg-[var(--bg-secondary)] rounded-2xl border border-transparent focus-within:border-[var(--accent-primary)] transition-colors">
            <MapPin className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
            <div className="w-full min-w-0">
              <label className="block text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Destination
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                onFocus={() => setShowSuggest(true)}
                onBlur={() => setTimeout(() => setShowSuggest(false), 180)}
                placeholder="Goa, Mumbai, Bangalore…"
                className="w-full bg-transparent text-sm font-semibold text-[var(--text-primary)] focus:outline-none placeholder:text-[var(--text-muted)]/60"
              />
            </div>
          </div>

          {showSuggest && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-[var(--surface-card)] rounded-2xl border border-[var(--border-hair)] shadow-2xl p-2 z-50">
              <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)] px-3 py-1.5">
                Curated Destinations
              </div>
              {DESTINATIONS.map((dest) => (
                <button
                  type="button"
                  key={dest.city}
                  onMouseDown={() => {
                    setDestination(dest.city);
                    setShowSuggest(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 text-left rounded-xl hover:bg-[var(--bg-secondary)] transition-colors"
                >
                  <div>
                    <span className="text-xs font-bold text-[var(--text-primary)] block">{dest.city}</span>
                    <span className="text-[10px] text-[var(--text-muted)]">{dest.state}</span>
                  </div>
                  <span className="text-[10px] font-semibold text-[var(--accent-primary)] bg-[var(--bg-secondary)] px-2.5 py-0.5 rounded-full">
                    {dest.tag}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dates */}
        <div className="md:col-span-3">
          <div className="h-full flex items-center gap-2.5 px-3.5 py-2.5 bg-[var(--bg-secondary)] rounded-2xl border border-transparent focus-within:border-[var(--accent-primary)] transition-colors">
            <Calendar className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
            <div className="w-full min-w-0">
              <label className="block text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Check-in &ndash; Out
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-transparent text-[11px] font-semibold text-[var(--text-primary)] focus:outline-none min-w-0"
                />
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-transparent text-[11px] font-semibold text-[var(--text-primary)] focus:outline-none min-w-0"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Guests & Budget */}
        <div className="md:col-span-3">
          <div className="h-full flex items-center gap-2.5 px-3.5 py-2.5 bg-[var(--bg-secondary)] rounded-2xl border border-transparent focus-within:border-[var(--accent-primary)] transition-colors">
            <Users className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
            <div className="w-full min-w-0">
              <label className="block text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Guests &amp; Budget
              </label>
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--text-primary)]">
                <select
                  aria-label="Guests"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="bg-transparent focus:outline-none cursor-pointer"
                >
                  <option value={1}>1 Guest</option>
                  <option value={2}>2 Guests</option>
                  <option value={3}>3 Guests</option>
                  <option value={4}>4 Guests</option>
                </select>
                <span className="text-[11px] text-[var(--accent-verify)] font-bold tabular-nums">
                  &le; ₹{Number(maxBudget).toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full h-full min-h-[50px] px-4 rounded-2xl bg-[var(--text-primary)] hover:bg-[var(--accent-primary)] text-[var(--bg-primary)] font-bold text-xs uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" />
            <span>Search</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchPanel;
