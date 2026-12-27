import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  X,
  Send,
  Database,
  ArrowUpRight,
  Trash2,
  Calendar,
  MapPin,
  Cpu,
} from 'lucide-react';
import { askMysteryStayAI, DEFAULT_SUGGESTIONS } from '../../services/aiAssistantService';

const renderInlineBold = (text) =>
  text.split('\n').map((line, lineIdx) => {
    const parts = line.split(/(\*\*.*?\*\*|`.*?`)/g).map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-bold text-[var(--text-primary)]">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code key={i} className="px-1 py-0.5 rounded bg-[#14251F]/10 dark:bg-white/10 text-[0.7rem] font-mono">
            {part.slice(1, -1)}
          </code>
        );
      }
      return <React.Fragment key={i}>{part}</React.Fragment>;
    });
    return (
      <div key={lineIdx} className={lineIdx > 0 ? 'mt-0.5' : ''}>
        {parts}
      </div>
    );
  });

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'ai',
  text:
    'Ask me about **MysteryStay DB deals** or **DSA** only. I can list, filter, sort by price/discount/DSA score, or find your best stay window.',
  source: 'DB Linked',
  algoTag: 'Scoped AI',
  suggestions: DEFAULT_SUGGESTIONS,
};

export const FloatingAIWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [dbStatus, setDbStatus] = useState('DB Linked');
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [open, messages, loading]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleSend = async (textOverride) => {
    const query = (textOverride ?? input).trim();
    if (!query || loading) return;

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: query }]);
    setInput('');
    setLoading(true);

    try {
      const reply = await askMysteryStayAI(query);
      if (reply.source) setDbStatus(reply.source);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'ai',
          ...reply,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'ai',
          text: 'Could not query the MysteryStay data service right now. Please try again.',
          algoTag: 'Retry',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setMessages([INITIAL_MESSAGE]);
  };

  return (
    <>
      {/* Floating Drawer */}
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="MysteryStay DB AI Assistant"
            className="fixed bottom-[4.5rem] right-4 sm:right-6 z-50 w-[23rem] sm:w-[25rem] max-w-[calc(100vw-2rem)] h-[32rem] max-h-[calc(100vh-6rem)] rounded-3xl overflow-hidden flex flex-col bg-[var(--surface-card)] border border-[#C6A66B]/45 shadow-[0_24px_60px_-12px_rgba(12,24,20,0.45)]"
          >
            {/* Header */}
            <header className="px-4 py-3 bg-[#14251F] text-white flex items-center justify-between gap-2 shrink-0 border-b border-[#C6A66B]/30">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-[#C6A66B] text-[#14251F] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold leading-tight truncate">MysteryStay AI</h2>
                  <div className="flex items-center gap-1.5 text-[0.68rem] text-[#DFCA9E]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <Database className="w-2.5 h-2.5" />
                    <span className="truncate">{dbStatus} · Data &amp; DSA only</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={handleClear}
                  title="Clear chat"
                  aria-label="Clear chat"
                  className="p-1.5 rounded-full hover:bg-white/10 text-white/75 hover:text-white transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setOpen(false)}
                  title="Close assistant"
                  aria-label="Close assistant"
                  className="p-1.5 rounded-full hover:bg-white/10 text-white/75 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-3 text-xs">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  {msg.role === 'user' ? (
                    <div className="max-w-[85%] px-3.5 py-2 rounded-2xl rounded-br-sm bg-[#14251F] text-[#DFCA9E] font-medium">
                      {msg.text}
                    </div>
                  ) : (
                    <div className="w-full space-y-2">
                      <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-[var(--bg-secondary)] border border-[var(--border-hair)] text-[var(--text-primary)] leading-relaxed">
                        {msg.algoTag && (
                          <div className="inline-flex items-center gap-1 mb-1.5 px-2 py-0.5 rounded-full bg-[#14251F] text-[#DFCA9E] text-[0.62rem] font-bold uppercase tracking-wider">
                            <Cpu className="w-2.5 h-2.5" />
                            {msg.algoTag}
                          </div>
                        )}
                        <div>{renderInlineBold(msg.text)}</div>
                      </div>

                      {/* Optimal Sliding Window Highlight */}
                      {msg.windowResult && (
                        <div className="p-2.5 rounded-xl border border-[#C6A66B]/50 bg-[#C6A66B]/10 flex items-center justify-between gap-2 text-[0.72rem]">
                          <div className="flex items-center gap-2 min-w-0">
                            <Calendar className="w-3.5 h-3.5 text-[#C6A66B] shrink-0" />
                            <div className="min-w-0">
                              <div className="font-bold text-[var(--text-primary)] truncate">
                                {msg.windowResult.bestStartDate} → {msg.windowResult.bestEndDate}
                              </div>
                              <div className="text-[0.66rem] text-[var(--text-muted)]">
                                Avg ${msg.windowResult.averageNightlyRate}/night · Total ${msg.windowResult.totalOptimizedCost}
                              </div>
                            </div>
                          </div>
                          <Link
                            to={`/v1/deals/${msg.windowResult.dealId}`}
                            onClick={() => setOpen(false)}
                            className="px-2.5 py-1 rounded-full bg-[#14251F] text-[#DFCA9E] text-[0.68rem] font-bold shrink-0"
                          >
                            Book
                          </Link>
                        </div>
                      )}

                      {/* Inline Matched Deal Cards */}
                      {msg.deals && msg.deals.length > 0 && (
                        <div className="space-y-1.5">
                          {msg.deals.map((deal) => (
                            <div
                              key={deal.dealId}
                              className="p-2.5 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-hair)] hover:border-[#C6A66B] transition-colors flex items-center justify-between gap-2.5"
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5 text-[0.66rem] text-[var(--text-muted)]">
                                  <MapPin className="w-2.5 h-2.5 text-[#C6A66B] shrink-0" />
                                  <span className="font-semibold text-[var(--text-primary)]">{deal.city}</span>
                                  <span>·</span>
                                  <span className="text-[#C6A66B] font-bold">−{deal.discountPercent}%</span>
                                  <span>·</span>
                                  <span>DSA {deal.dsaScore}</span>
                                </div>
                                <div className="font-semibold text-[0.72rem] text-[var(--text-primary)] truncate mt-0.5">
                                  {deal.hotelName || deal.mysteryTitle || deal.maskedTitle || 'Unlisted 5-Star Sanctuary'}
                                </div>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className="text-xs font-extrabold text-[var(--text-primary)] tabular-nums">
                                    ${Number(deal.mysteryPrice).toFixed(0)}/n
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleSend(`best 3-night window in ${deal.city}`)}
                                    className="text-[0.68rem] font-semibold text-[#C6A66B] hover:underline"
                                  >
                                    Best window
                                  </button>
                                </div>
                              </div>
                              <Link
                                to={`/v1/deals/${deal.dealId}`}
                                onClick={() => setOpen(false)}
                                aria-label={`Inspect ${deal.city} deal`}
                                className="w-8 h-8 rounded-full bg-[#14251F] hover:bg-[#C6A66B] text-[#DFCA9E] hover:text-[#14251F] flex items-center justify-center shrink-0 transition-colors"
                              >
                                <ArrowUpRight className="w-4 h-4" />
                              </Link>
                            </div>
                          ))}
                          {msg.searchUrl && msg.deals.length > 1 && (
                            <Link
                              to={msg.searchUrl}
                              onClick={() => setOpen(false)}
                              className="inline-flex items-center gap-1 text-[0.68rem] font-bold text-[#C6A66B] hover:underline pl-1"
                            >
                              Open full results in Search <ArrowUpRight className="w-3 h-3" />
                            </Link>
                          )}
                        </div>
                      )}

                      {/* Quick Suggestion Chips */}
                      {msg.suggestions && msg.suggestions.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                          {msg.suggestions.map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => handleSend(s)}
                              className="px-2.5 py-1 rounded-full text-[0.68rem] font-semibold bg-[var(--surface-card)] border border-[var(--border-hair)] hover:border-[#C6A66B] hover:bg-[#14251F] hover:text-[#DFCA9E] text-[var(--text-primary)] transition-colors"
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-hair)] text-[0.72rem] text-[var(--text-muted)]">
                  <Sparkles className="w-3 h-3 text-[#C6A66B] animate-pulse" />
                  Querying DB &amp; running DSA...
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-2.5 border-t border-[var(--border-hair)] bg-[var(--surface-card)] flex items-center gap-2 shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask: sort lowest price, Goa deals, Trie..."
                className="flex-1 min-w-0 px-3 py-2 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-hair)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#C6A66B]"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send message"
                className="w-9 h-9 rounded-full bg-[#14251F] hover:bg-[#C6A66B] text-[#DFCA9E] hover:text-[#14251F] disabled:opacity-40 flex items-center justify-center shrink-0 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Small Floating Launcher Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close MysteryStay AI' : 'Open MysteryStay AI'}
        className="fixed bottom-4 right-4 sm:right-6 z-50 h-12 px-4 rounded-full bg-[#14251F] hover:bg-[#1F3A30] text-[#DFCA9E] border-2 border-[#C6A66B] shadow-[0_12px_32px_-8px_rgba(12,24,20,0.6)] flex items-center gap-2 transition-transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#C6A66B] focus:ring-offset-2"
      >
        {open ? (
          <X className="w-4 h-4" />
        ) : (
          <>
            <Sparkles className="w-4 h-4 text-[#DFCA9E]" />
            <span className="text-xs font-extrabold tracking-wide uppercase">Ask AI</span>
          </>
        )}
      </button>
    </>
  );
};

export default FloatingAIWidget;
