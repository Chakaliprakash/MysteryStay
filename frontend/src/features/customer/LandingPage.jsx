import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  TrendingDown,
  ArrowRight,
  Building,
  Compass,
  Award,
  CheckCircle2,
  Star,
  ShieldCheck,
  Lock,
  Cpu
} from 'lucide-react';
import SearchPanel from '../../components/forms/SearchPanel';
import MysteryDealCard from '../../components/cards/MysteryDealCard';
import Modal from '../../components/common/Modal';
import HeroAtmosphericReel from '../../components/common/HeroAtmosphericReel';
import { dealService } from '../../services/dealService';
import { dsaService } from '../../services/dsaService';

const CATEGORIES = [
  { id: 'ALL', label: 'All Stays', icon: Sparkles },
  { id: 'BEACH', label: 'Coastal', icon: Compass },
  { id: 'HERITAGE', label: 'Heritage', icon: Building },
  { id: 'EXECUTIVE', label: 'City Suites', icon: Award },
  { id: 'SUPER_DEAL', label: '45%+ Off', icon: TrendingDown },
];

const MARQUEE_ITEMS = [
  'BOOK SMART, STAY 5-STAR',
  'UP TO 55% OFF RETAIL',
  'GOA CLIFFSIDE VILLAS',
  'MUMBAI SKY SUITES',
  'JAIPUR PALACES',
  'ZERO DOUBLE BOOKINGS',
  'INSTANT VAULT REVEAL',
];

const STEPS = [
  { num: '01', title: 'Browse Masked Vaults', desc: 'Pick location, star tier, and budget. Property identity stays hidden to protect partner rates.' },
  { num: '02', title: 'Atomic Booking Lock', desc: 'Pessimistic row locking & optimistic versioning guarantee zero double-bookings under load.' },
  { num: '03', title: 'Instant Reveal', desc: 'Payment verification immediately unlocks the exact hotel name, address, and QR pass.' },
];

export const LandingPage = () => {
  const [deals, setDeals] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [optimizedModalDeal, setOptimizedModalDeal] = useState(null);
  const [optimizerData, setOptimizerData] = useState(null);

  useEffect(() => {
    dealService.getPublicDeals().then(setDeals).catch(() => {});
  }, []);

  const handleOpenOptimizer = async (deal) => {
    setOptimizedModalDeal(deal);
    const data = await dsaService.getBestStayWindow(deal.dealId, 3);
    setOptimizerData(data);
  };

  const filteredDeals = deals.filter((deal) => {
    if (selectedCategory === 'ALL') return true;
    const city = (deal.city || '').toLowerCase();
    if (selectedCategory === 'BEACH') return city === 'goa';
    if (selectedCategory === 'HERITAGE') return city === 'bangalore' || city === 'delhi' || city === 'jaipur';
    if (selectedCategory === 'EXECUTIVE') return city === 'mumbai' || city === 'hyderabad';
    if (selectedCategory === 'SUPER_DEAL') return (deal.discountPercent || 0) >= 45;
    return true;
  });

  return (
    <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-hidden">
      {/* 1. BOLD MODERN POSTER HERO (Sanzo Wada: Deep Pine Emerald × Chrysanthemum Gold × Persimmon) */}
      <section className="relative hero-mix text-[#FAF6EE] overflow-hidden pt-8 pb-10 sm:pt-12 sm:pb-14">
        {/* Atmospheric Looping Hero Background Reel (plug-and-play Google Flow MP4 + Ken Burns fallback) */}
        <HeroAtmosphericReel />

        {/* Bold Sweeping Forest Obsidian Wave Ribbons */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="absolute bottom-0 inset-x-0 w-full h-[62%] pointer-events-none select-none"
        >
          <path d="M0,180 C240,60 440,320 760,180 C1080,40 1260,260 1440,140 L1440,420 L0,420 Z" fill="#0C1814" />
          <path d="M0,250 C280,150 520,380 860,250 C1140,145 1290,320 1440,220 L1440,420 L0,420 Z" fill="url(#mixWave)" />
          <path d="M0,310 C280,220 560,400 900,300 C1160,220 1320,350 1440,275 L1440,420 L0,420 Z" fill="#0C1814" />
          <defs>
            <linearGradient id="mixWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#14251F" />
              <stop offset="50%" stopColor="#C6A66B" />
              <stop offset="100%" stopColor="#14251F" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          {/* Giant Centered Display Headline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-poster uppercase text-4xl sm:text-6xl lg:text-[4.6rem] text-white tracking-[-0.045em] leading-[0.94]">
              Book Smart,<br />
              Stay <span className="inline-block bg-[#0D0D0F] text-white px-4 py-0.5 rounded-2xl -rotate-1 mx-1">5-Star!</span>
            </h1>
          </motion.div>

          {/* Centerpiece Stage with Floating Badges */}
          <div className="relative mt-6 sm:mt-8 flex items-center justify-center">
            {/* Left Floating Card: Hidden Rates */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="hidden md:flex flex-col gap-2 w-44 p-3 rounded-2xl bg-[#0D0D0F] text-white border border-white/15 shadow-2xl absolute left-2 lg:left-8 top-6 -rotate-3 float-slow z-20"
            >
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-white/70">
                <span>Hidden Rates</span>
                <Lock className="w-3 h-3 text-[#E6B86A]" />
              </div>
              <img
                src="/assets/showcase-coastal.jpg"
                alt="Luxury suite preview"
                className="w-full h-20 object-cover rounded-xl"
              />
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold">Up to 55% Off</span>
                <span className="px-2 py-0.5 rounded-full bg-[#F5B841] text-[#0A0D14] text-[9px] font-extrabold">LIVE</span>
              </div>
            </motion.div>

            {/* Bottom-Left Pill Badge: Top Quality */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="hidden md:flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#0D0D0F] text-white border border-white/15 shadow-2xl absolute left-4 lg:left-14 bottom-4 rotate-1 float-delay z-20"
            >
              <div className="w-9 h-9 rounded-full bg-[#F5B841] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#0A0D14]" />
              </div>
              <div>
                <div className="text-xs font-extrabold leading-tight">5-Star Properties Only!</div>
                <div className="text-[10px] text-white/65">Verified partners · Rate parity</div>
              </div>
            </motion.div>

            {/* Center Hero Showcase Frame (matches Midnight Teal & Gold) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="relative z-10 w-[19rem] sm:w-[25rem] lg:w-[29rem] aspect-[4/3] rounded-[2rem] overflow-hidden shadow-[0_30px_70px_-15px_rgba(0,0,0,0.55)] border-4 border-[#E6B86A]/45"
            >
              <img
                src="/assets/hero-architecture.jpg"
                alt="Luxury twilight boutique hotel"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>

            {/* Top-Right Circular Stamp */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="hidden md:flex flex-col items-center gap-1.5 absolute right-4 lg:right-12 top-2 z-20 float-delay"
            >
              <div className="w-24 h-24 rounded-full bg-white text-[#0D0D0F] p-1 shadow-2xl overflow-hidden border-4 border-[#0D0D0F]">
                <img
                  src="/assets/showcase-heritage.jpg"
                  alt="Verified luxury palace"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#0D0D0F] text-white text-[10px] font-bold uppercase tracking-wider">
                Instant Reveal
              </span>
            </motion.div>

            {/* Bottom-Right Giant Rating Stat */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="hidden md:flex flex-col items-end absolute right-4 lg:right-12 bottom-6 z-20 text-right float-slow"
            >
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/80">Top-Rated Vault Engine</div>
              <div className="font-poster text-5xl text-white leading-none tabular-nums">5.0</div>
              <div className="flex items-center gap-0.5 text-[#FACC15] mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Floating Search Panel sitting right across the bottom wave */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="relative z-30 mt-6 sm:mt-8 w-full max-w-6xl mx-auto"
          >
            <SearchPanel />
          </motion.div>
        </div>
      </section>

      {/* 2. BOLD SCROLLING MARQUEE BANNER */}
      <div className="marquee-wrap overflow-hidden bg-[#0D0D0F] text-white py-3.5 border-y border-white/10 select-none">
        <div className="marquee-track flex items-center gap-10 text-xs font-extrabold uppercase tracking-[0.22em]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-10 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[#D4A03E]">&#9679;</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. SIGNATURE COLLECTIONS */}
      <section className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 pt-14 pb-16 space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#14251F]/10 text-[#14251F] text-[10px] font-extrabold uppercase tracking-[0.2em]">
              Collections
            </span>
            <h2 className="font-poster text-3xl sm:text-4xl mt-2 uppercase">Curated Escapes</h2>
          </div>
          <Link to="/v1/hotels" className="hidden sm:inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider hover:text-[#C6A66B]">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 group relative h-[17.5rem] sm:h-[21rem] rounded-3xl overflow-hidden shadow-lg">
            <img src="/assets/showcase-coastal.jpg" alt="Coastal cliffside villa" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white flex items-end justify-between gap-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#D4A03E]">01 / Coastal</span>
                <h3 className="font-poster text-2xl sm:text-3xl mt-1">Cliffside Sanctuaries</h3>
                <p className="text-xs text-white/75 mt-1">Masked up to 52% below retail.</p>
              </div>
              <Link to="/v1/hotels" className="w-11 h-11 rounded-full bg-[#F5B841] text-[#0A0D14] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 group relative h-[17.5rem] sm:h-[21rem] rounded-3xl overflow-hidden shadow-lg">
            <img src="/assets/showcase-heritage.jpg" alt="Royal heritage courtyard" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 text-white flex items-end justify-between gap-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C85A3F]">02 / Heritage</span>
                <h3 className="font-poster text-2xl mt-1">Royal Courtyards</h3>
                <p className="text-xs text-white/75 mt-1">Restored palaces across India.</p>
              </div>
              <Link to="/v1/hotels" className="w-11 h-11 rounded-full bg-white text-[#0A0F12] flex items-center justify-center shrink-0 group-hover:bg-[#E6B86A] transition-colors">
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CURATED MYSTERY DEALS GRID */}
      <section className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 pb-20 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#14251F]/10 text-[#14251F] text-[10px] font-extrabold uppercase tracking-[0.2em]">
              Live Inventory
            </span>
            <h2 className="font-poster text-3xl sm:text-4xl mt-2 uppercase">Featured Mystery Stays</h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#14251F] text-[#DFCA9E] shadow-md'
                      : 'bg-[var(--surface-card)] text-[var(--text-muted)] border border-[var(--border-hair)] hover:border-[#C6A66B]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDeals.map((deal, idx) => (
            <motion.div
              key={deal.dealId || deal.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
            >
              <MysteryDealCard deal={deal} onViewOptimizedWindow={handleOpenOptimizer} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. BOLD 3-STEP HOW IT WORKS BLOCK */}
      <section className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 pb-20">
        <div className="rounded-[2rem] bg-[#0D0D0F] text-white p-8 sm:p-12 overflow-hidden relative">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#C6A66B]/25 blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <span className="inline-block px-3 py-1 rounded-full bg-[#D4A03E] text-[#111A16] text-[10px] font-extrabold uppercase tracking-[0.2em]">
              How It Works
            </span>
            <h2 className="font-poster text-3xl sm:text-5xl mt-3 uppercase max-w-2xl leading-[0.98]">
              Three fast steps from mystery to check-in.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              {STEPS.map((step) => (
                <div key={step.num} className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2.5">
                  <div className="font-poster text-3xl text-[#E6B86A]">{step.num}</div>
                  <h3 className="font-poster text-xl text-white">{step.title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 text-xs text-white/70">
                <Cpu className="w-4 h-4 text-[#E6B86A]" />
                Test the live pessimistic locking, PriorityQueue &amp; Trie algorithms.
              </span>
              <Link
                to="/v1/search/algorithms"
                className="px-5 py-2.5 rounded-full bg-[#F5B841] text-[#0A0D14] hover:bg-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
              >
                Open DSA Lab <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {optimizedModalDeal && (
        <Modal
          isOpen={!!optimizedModalDeal}
          onClose={() => { setOptimizedModalDeal(null); setOptimizerData(null); }}
          title="Best Stay Window (Sliding Window)"
        >
          <div className="space-y-4">
            <p className="text-sm text-[var(--text-muted)]">
              Lowest-cost consecutive 3-night window for <strong>{optimizedModalDeal.maskedTitle || optimizedModalDeal.city}</strong>:
            </p>
            {optimizerData ? (
              <div className="p-4 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-hair)] space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--accent-verify)]">
                  <CheckCircle2 className="w-4 h-4" /> Optimal Window Found
                </div>
                <pre className="text-xs text-[var(--text-primary)] overflow-x-auto whitespace-pre-wrap">
                  {JSON.stringify(optimizerData, null, 2)}
                </pre>
              </div>
            ) : (
              <div className="text-sm text-[var(--text-muted)]">Computing optimal window…</div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};

export default LandingPage;
