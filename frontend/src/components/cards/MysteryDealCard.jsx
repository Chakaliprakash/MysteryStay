import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Lock, ArrowUpRight } from 'lucide-react';

export const MysteryDealCard = ({ deal, onViewOptimizedWindow }) => {
  const starCount = Math.round(deal.starRating || 5);
  const marketPrice = deal.originalPrice || deal.retailPrice || Math.round((deal.mysteryPrice || 240) * 1.7);
  const price = deal.mysteryPrice || deal.discountedPrice || 192;
  const discount = deal.discountPercent || Math.round(((marketPrice - price) / marketPrice) * 100);
  const amenities = deal.amenityClues || deal.amenities || [];
  const locationLabel = deal.zoneArea || deal.neighborhood || deal.locality || 'Prime District';
  const title = deal.hotelName || deal.mysteryTitle || deal.maskedTitle || deal.maskedName || `Unlisted ${starCount}-Star Sanctuary`;
  const subtitle = deal.hotelName ? (deal.mysteryTitle || deal.descriptionClues) : (deal.descriptionClues || deal.description || 'Verified five-star property revealed instantly upon reservation lock.');
  const description = subtitle;
  const img =
    deal.imageUrl ||
    deal.coverImage ||
    '/assets/showcase-coastal.jpg';

  return (
    <article className="group rounded-3xl overflow-hidden bg-[var(--surface-card)] border border-[var(--border-hair)] luxury-card-hover flex flex-col">
      {/* Full-bleed image stage */}
      <div className="relative h-60 overflow-hidden bg-[var(--bg-secondary)]">
        <img
          src={img}
          alt={deal.maskedName || deal.city || 'Luxury Mystery Stay'}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

        {/* Minimal Floating Badges */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[10px] font-semibold uppercase tracking-wider border border-white/15">
            <Lock className="w-3 h-3 text-[var(--accent-bright)]" />
            {deal.brandChain || '5-Star Partner'}
          </span>
          <span className="px-3 py-1 rounded-full bg-[var(--accent-primary)] text-white text-[11px] font-bold tracking-tight tabular-nums shadow-lg">
            −{discount}%
          </span>
        </div>

        <div className="absolute bottom-4 inset-x-4 flex items-end justify-between text-white">
          <div className="flex items-center gap-1 text-xs text-white/90 font-medium">
            <MapPin className="w-3.5 h-3.5 text-[var(--accent-bright)]" />
            <span>{locationLabel}, {deal.city}</span>
          </div>
          <div className="flex items-center gap-0.5 text-[var(--accent-bright)]">
            {Array.from({ length: Math.min(5, starCount) }).map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-current" />
            ))}
          </div>
        </div>
      </div>

      {/* Editorial Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="font-editorial text-xl text-[var(--text-primary)] leading-snug group-hover:text-[var(--accent-primary)] transition-colors">
            {title}
          </h3>
          <p className="text-xs text-[var(--text-muted)] mt-1.5 line-clamp-2">
            {description}
          </p>
          {amenities.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {amenities.slice(0, 3).map((a, idx) => (
                <span key={idx} className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-[var(--bg-secondary)] text-[var(--text-muted)]">
                  {a}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-[var(--border-hair)] flex items-end justify-between gap-3">
          <div>
            <span className="text-[11px] line-through text-[var(--text-muted)] tabular-nums block">
              ${Number(marketPrice).toLocaleString('en-US')} / night
            </span>
            <span className="font-editorial text-2xl text-[var(--text-primary)] tabular-nums leading-none">
              ${Number(price).toLocaleString('en-US')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {onViewOptimizedWindow && (
              <button
                onClick={() => onViewOptimizedWindow(deal)}
                className="px-3 py-2 rounded-full text-[11px] font-semibold border border-[var(--border-hair)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] transition-colors"
              >
                Best Window
              </button>
            )}
            <Link
              to={`/v1/deals/${deal.dealId || deal.id}`}
              className="w-9 h-9 rounded-full bg-[var(--text-primary)] hover:bg-[var(--accent-primary)] text-[var(--bg-primary)] flex items-center justify-center transition-colors"
              aria-label="Inspect deal"
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default MysteryDealCard;
