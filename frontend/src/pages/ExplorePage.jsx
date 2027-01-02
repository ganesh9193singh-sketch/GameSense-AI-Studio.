import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import {
  ClockIcon,
  GitCompareArrowsIcon,
  LayersIcon,
  LayoutGridIcon,
  ListIcon,
  SearchIcon,
  StarIcon,
  XIcon,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { featuredGames } from '../data/gameData.js';
import { TiltCard } from '../components/TiltCard.jsx';
import { GameCard } from '../components/GameCard.jsx';

export function ExplorePage() {
  let e = useLocation();
  let t = useNavigate();
  let [n, r] = useState('');
  let [i, a] = useState('All');
  let [o, s] = useState('All');
  let [c, l] = useState(0);
  let [u, d] = useState('rating');
  let [f, p] = useState('grid');
  let [m, h] = useState(null);
  useEffect(() => {
    let t = e.state?.openGameId;
    if (t) {
      let e = featuredGames.find((e) => e.id === t);
      e && h(e);
    }
    e.state?.presetGenre && a(e.state.presetGenre);
    typeof e.state?.presetMinRating == 'number' && l(e.state.presetMinRating);
  }, [e.state]);
  let g = useMemo(() => {
    let e = new Set();
    featuredGames.forEach((t) => (t.genres || []).forEach((t) => e.add(t)));
    return ['All', ...Array.from(e).sort()];
  }, []);
  let _ = useMemo(() => {
    let e = new Set();
    featuredGames.forEach((t) => (t.platforms || []).forEach((t) => e.add(t)));
    return ['All', ...Array.from(e).sort()];
  }, []);
  let y = useMemo(() => {
    let e = n.trim().toLowerCase();
    return featuredGames
      .filter(
        (t) =>
          !(
            (e &&
              !t.name.toLowerCase().includes(e) &&
              !t.summary.toLowerCase().includes(e)) ||
            (i !== 'All' && !(t.genres || []).includes(i)) ||
            (o !== 'All' && !(t.platforms || []).includes(o)) ||
            (c > 0 && t.rating < c)
          ),
      )
      .sort((e, t) =>
        u === 'rating'
          ? t.rating - e.rating
          : u === 'reviews'
            ? (t.reviewCount || 0) - (e.reviewCount || 0)
            : u === 'name'
              ? e.name.localeCompare(t.name)
              : 0,
      );
  }, [n, i, o, c, u]);
  return (
    <div
      className="page-wrap"
      style={{
        paddingTop: 0,
      }}
    >
      <section
        style={{
          padding: '54px 0 38px',
          marginBottom: 32,
          borderBottom: '1px solid var(--border)',
          background:
            'linear-gradient(180deg, rgba(6,7,10,0.68) 0%, rgba(8,9,12,0.96) 100%), url(/images/gallery-fantasy.jpg) center/cover no-repeat',
        }}
      >
        <div className="container">
          <div
            className="page-header"
            style={{
              marginBottom: 0,
            }}
          >
            <div className="page-eyebrow">
              Game Catalog Explorer • Dreamy Realm
            </div>
            <h1 className="page-title heading-3d">Explore PC Games</h1>
            <p className="page-subtitle">
              {'Browse a curated high-signal slice of '}
              {featuredGames.length}
              {' titles extracted read-only from'}{' '}
              <code
                className="mono"
                style={{
                  color: 'var(--accent-2)',
                }}
              >
                all_games_PC.csv
              </code>
              . Hover cards for 3D tilt, filter effortlessly, and click any game
              for full details.
            </p>
          </div>
        </div>
      </section>
      <div className="container">
        <div
          className="surface"
          style={{
            padding: 20,
            marginBottom: 28,
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: 14,
              marginBottom: 16,
            }}
          >
            <div>
              <label className="label" htmlFor="explore-search">
                Search title or summary
              </label>
              <div
                style={{
                  position: 'relative',
                }}
              >
                <SearchIcon
                  size={16}
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-subtle)',
                  }}
                />
                <input
                  id="explore-search"
                  className="input"
                  style={{
                    paddingLeft: 38,
                  }}
                  placeholder="Search games..."
                  value={n}
                  onChange={(e) => r(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="label" htmlFor="explore-platform">
                Platform
              </label>
              <select
                id="explore-platform"
                className="select"
                value={o}
                onChange={(e) => s(e.target.value)}
              >
                {_.map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="explore-sort">
                Sort by
              </label>
              <select
                id="explore-sort"
                className="select"
                value={u}
                onChange={(e) => d(e.target.value)}
              >
                <option value="rating">Highest Rating</option>
                <option value="reviews">Most Reviewed</option>
                <option value="name">Title (A–Z)</option>
              </select>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 20,
              justifyContent: 'space-between',
              alignItems: 'flex-start',
            }}
          >
            <div
              style={{
                flex: 1,
                minWidth: 260,
              }}
            >
              <span className="label">Genre</span>
              <div className="chip-group">
                {g.map((e) => (
                  <button
                    key={e}
                    type="button"
                    className={`chip${i === e ? ' active' : ''}`}
                    onClick={() => a(e)}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="label">Rating</span>
              <div className="chip-group">
                {[
                  {
                    label: 'Any',
                    value: 0,
                  },
                  {
                    label: '80+',
                    value: 80,
                  },
                  {
                    label: '90+',
                    value: 90,
                  },
                ].map((e) => (
                  <button
                    key={e.label}
                    type="button"
                    className={`chip${c === e.value ? ' active' : ''}`}
                    onClick={() => l(e.value)}
                  >
                    {e.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            marginBottom: 18,
          }}
        >
          <span
            className="mono muted"
            style={{
              fontSize: '0.84rem',
            }}
          >
            {'Showing '}
            {y.length}
            {' of '}
            {featuredGames.length}
            {' curated titles'}
          </span>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            {(n || i !== 'All' || o !== 'All' || c > 0) && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  r('');
                  a('All');
                  s('All');
                  l(0);
                }}
              >
                Reset Filters
              </button>
            )}
            <div
              style={{
                display: 'inline-flex',
                padding: 3,
                borderRadius: 999,
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
              }}
            >
              <button
                type="button"
                onClick={() => p('grid')}
                aria-label="Grid view"
                style={{
                  border: 'none',
                  borderRadius: 999,
                  padding: '6px 10px',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                  background: f === 'grid' ? 'var(--accent)' : 'transparent',
                  color:
                    f === 'grid' ? 'var(--accent-ink)' : 'var(--text-muted)',
                }}
              >
                <LayoutGridIcon size={15} />
              </button>
              <button
                type="button"
                onClick={() => p('list')}
                aria-label="List view"
                style={{
                  border: 'none',
                  borderRadius: 999,
                  padding: '6px 10px',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                  background: f === 'list' ? 'var(--accent)' : 'transparent',
                  color:
                    f === 'list' ? 'var(--accent-ink)' : 'var(--text-muted)',
                }}
              >
                <ListIcon size={15} />
              </button>
            </div>
          </div>
        </div>
        {y.length === 0 ? (
          <div
            className="surface"
            style={{
              padding: 48,
              textAlign: 'center',
            }}
          >
            <h3
              style={{
                marginBottom: 8,
              }}
            >
              No matching games found
            </h3>
            <p className="muted">
              Try broadening your search text or clearing the
              genre/platform/rating filters.
            </p>
          </div>
        ) : f === 'grid' ? (
          <div className="games-grid">
            {y.map((e) => (
              <TiltCard
                key={e.id}
                className="game-card"
                onClick={() => h(e)}
                role="button"
                tabIndex={0}
                onKeyDown={(t) => {
                  (t.key === 'Enter' || t.key === ' ') &&
                    (t.preventDefault(), h(e));
                }}
              >
                <GameCard game={e} />
                <div
                  style={{
                    padding: 18,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    flex: 1,
                  }}
                >
                  <h3
                    style={{
                      fontSize: '1.08rem',
                      lineHeight: 1.25,
                    }}
                  >
                    {e.name}
                  </h3>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 6,
                    }}
                  >
                    {(e.genres || []).slice(0, 3).map((e) => (
                      <span
                        key={e}
                        className="badge"
                        style={{
                          fontSize: '0.72rem',
                          padding: '3px 9px',
                        }}
                      >
                        {e}
                      </span>
                    ))}
                  </div>
                  <p
                    className="muted"
                    style={{
                      fontSize: '0.85rem',
                      flex: 1,
                    }}
                  >
                    {e.summary.slice(0, 112)}...
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingTop: 8,
                      borderTop: '1px solid var(--border)',
                    }}
                  >
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.8rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <StarIcon size={13} color="var(--accent)" />
                      {e.rating.toFixed(1)}
                    </span>
                    <button
                      type="button"
                      className="mono"
                      onClick={(n) => {
                        n.stopPropagation();
                        t('/similar', {
                          state: {
                            gameId: e.id,
                          },
                        });
                      }}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        color: 'var(--accent-2)',
                        fontSize: '0.76rem',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        padding: 0,
                      }}
                    >
                      <GitCompareArrowsIcon size={12} />
                      {' Similar'}
                    </button>
                    <span
                      className="subtle mono"
                      style={{
                        fontSize: '0.76rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <ClockIcon size={12} />
                      {e.mainHours ? `${e.mainHours}h` : 'N/A'}
                    </span>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            {y.map((e) => (
              <div
                key={e.id}
                className="surface"
                onClick={() => h(e)}
                role="button"
                tabIndex={0}
                onKeyDown={(t) => {
                  (t.key === 'Enter' || t.key === ' ') &&
                    (t.preventDefault(), h(e));
                }}
                style={{
                  padding: '16px 20px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    minWidth: 240,
                    flex: 1,
                  }}
                >
                  <h3
                    style={{
                      fontSize: '1.06rem',
                      marginBottom: 4,
                    }}
                  >
                    {e.name}
                  </h3>
                  <p
                    className="muted"
                    style={{
                      fontSize: '0.84rem',
                    }}
                  >
                    {e.summary.slice(0, 120)}...
                  </p>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    flexWrap: 'wrap',
                  }}
                >
                  {(e.genres || []).slice(0, 2).map((e) => (
                    <span
                      key={e}
                      className="badge"
                      style={{
                        fontSize: '0.72rem',
                      }}
                    >
                      {e}
                    </span>
                  ))}
                  <span className="badge badge-accent mono">
                    <StarIcon size={12} /> {e.rating.toFixed(1)}
                  </span>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={(n) => {
                      n.stopPropagation();
                      t('/similar', {
                        state: {
                          gameId: e.id,
                        },
                      });
                    }}
                  >
                    Similar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <AnimatePresence>
        {m && (
          <motion.div
            className="modal-backdrop"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            onClick={() => h(null)}
          >
            <motion.div
              className="modal-panel"
              initial={{
                opacity: 0,
                y: 20,
                scale: 0.97,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 12,
                scale: 0.98,
              }}
              transition={{
                duration: 0.22,
              }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${m.name} details`}
            >
              <div
                style={{
                  position: 'relative',
                }}
              >
                <GameCard game={m} height={210} hideRating />
                <button
                  type="button"
                  onClick={() => h(null)}
                  aria-label="Close detail dialog"
                  style={{
                    position: 'absolute',
                    top: 14,
                    right: 14,
                    zIndex: 5,
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(8,9,12,0.78)',
                    color: '#fff',
                    display: 'grid',
                    placeItems: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <XIcon size={18} />
                </button>
              </div>
              <div
                style={{
                  padding: 26,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 12,
                    marginBottom: 14,
                  }}
                >
                  <h2
                    style={{
                      fontSize: '1.75rem',
                    }}
                  >
                    {m.name}
                  </h2>
                  <span className="badge badge-accent mono">
                    <StarIcon size={13} /> {m.rating.toFixed(1)}
                    {' / 100'}
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginBottom: 18,
                  }}
                >
                  {(m.genres || []).map((e) => (
                    <span key={e} className="badge badge-cyan">
                      {e}
                    </span>
                  ))}
                  {(m.platforms || []).map((e) => (
                    <span key={e} className="badge">
                      <LayersIcon size={11} /> {e}
                    </span>
                  ))}
                </div>
                <p
                  className="muted"
                  style={{
                    fontSize: '0.96rem',
                    marginBottom: 22,
                  }}
                >
                  {m.summary}
                </p>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                    gap: 12,
                    marginBottom: 24,
                  }}
                >
                  <div
                    className="surface"
                    style={{
                      padding: 14,
                    }}
                  >
                    <div
                      className="subtle mono"
                      style={{
                        fontSize: '0.72rem',
                      }}
                    >
                      MAIN STORY
                    </div>
                    <div
                      className="font-display"
                      style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        marginTop: 4,
                      }}
                    >
                      {m.mainHours ? `${m.mainHours}h` : '—'}
                    </div>
                  </div>
                  <div
                    className="surface"
                    style={{
                      padding: 14,
                    }}
                  >
                    <div
                      className="subtle mono"
                      style={{
                        fontSize: '0.72rem',
                      }}
                    >
                      MAIN + EXTRA
                    </div>
                    <div
                      className="font-display"
                      style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        marginTop: 4,
                      }}
                    >
                      {m.extraHours ? `${m.extraHours}h` : '—'}
                    </div>
                  </div>
                  <div
                    className="surface"
                    style={{
                      padding: 14,
                    }}
                  >
                    <div
                      className="subtle mono"
                      style={{
                        fontSize: '0.72rem',
                      }}
                    >
                      COMPLETIONIST
                    </div>
                    <div
                      className="font-display"
                      style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        marginTop: 4,
                      }}
                    >
                      {m.completionistHours ? `${m.completionistHours}h` : '—'}
                    </div>
                  </div>
                  <div
                    className="surface"
                    style={{
                      padding: 14,
                    }}
                  >
                    <div
                      className="subtle mono"
                      style={{
                        fontSize: '0.72rem',
                      }}
                    >
                      REVIEW COUNT
                    </div>
                    <div
                      className="font-display"
                      style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        marginTop: 4,
                      }}
                    >
                      {m.reviewCount ? m.reviewCount.toLocaleString() : '—'}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 12,
                    justifyContent: 'flex-end',
                  }}
                >
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => h(null)}
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      let e = m.id;
                      h(null);
                      t('/similar', {
                        state: {
                          gameId: e,
                        },
                      });
                    }}
                  >
                    <GitCompareArrowsIcon size={16} />
                    Find Similar Games
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
