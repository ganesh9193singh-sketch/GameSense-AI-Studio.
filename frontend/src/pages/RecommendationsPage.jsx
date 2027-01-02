import { useMemo, useState } from 'react';
import {
  ClockIcon,
  GitCompareArrowsIcon,
  InfoIcon,
  SparklesIcon,
  StarIcon,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { featuredGames } from '../data/gameData.js';
import { findSimilarGames, recommendGames } from '../utils/recommendations.js';
import { GameCard } from '../components/GameCard.jsx';

export function RecommendationsPage() {
  let [e, t] = useState('All');
  let [n, r] = useState('All');
  let [i, a] = useState(75);
  let [o, s] = useState('any');
  let [c, l] = useState(null);
  let u = useMemo(() => {
    let e = new Set();
    featuredGames.forEach((t) => (t.genres || []).forEach((t) => e.add(t)));
    return ['All', ...Array.from(e).sort()];
  }, []);
  let d = useMemo(() => {
    let e = new Set();
    featuredGames.forEach((t) => (t.platforms || []).forEach((t) => e.add(t)));
    return ['All', ...Array.from(e).sort()];
  }, []);
  let f = useMemo(
    () =>
      recommendGames(featuredGames, {
        genre: e,
        platform: n,
        minRating: i,
        maxHours: o,
      }),
    [e, n, i, o],
  );
  let p = useMemo(
    () => (c ? f.find((e) => e.id === c) || f[0] || null : f[0] || null),
    [c, f],
  );
  let m = useMemo(() => (p ? findSimilarGames(p, featuredGames, 3) : []), [p]);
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
            'linear-gradient(180deg, rgba(6,7,10,0.72) 0%, rgba(8,9,12,0.96) 100%), url(/images/gallery-cyber.jpg) center/cover no-repeat',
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
              Preference-Driven Discovery • GameHub Edition
            </div>
            <h1 className="page-title heading-3d">
              Smart Game Recommendations
            </h1>
            <p className="page-subtitle">
              Dial in your preferred genre, platform, minimum rating, and
              playtime window to get tailored matches alongside instant
              similar-game suggestions.
            </p>
          </div>
        </div>
      </section>
      <div className="container">
        <div className="demo-banner">
          <InfoIcon
            size={18}
            style={{
              flexShrink: 0,
              marginTop: 2,
            }}
          />
          <div>
            <strong>Frontend Heuristic Preview:</strong>
            {' Recommendations currently filter and rank the curated'}{' '}
            <code>all_games_PC.csv</code>
            {' slice client-side. The backend architecture is ready for'}{' '}
            <strong>TF-IDF + Cosine Similarity</strong>
            {' powered by FastAPI.'}
          </div>
        </div>
        <div
          className="surface"
          style={{
            padding: 24,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: 20,
            }}
          >
            <div>
              <label className="label" htmlFor="rec-genre">
                Preferred Genre
              </label>
              <select
                id="rec-genre"
                className="select"
                value={e}
                onChange={(e) => t(e.target.value)}
              >
                {u.map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="rec-platform">
                Platform
              </label>
              <select
                id="rec-platform"
                className="select"
                value={n}
                onChange={(e) => r(e.target.value)}
              >
                {d.map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="rec-hours">
                Playing-Time Preference
              </label>
              <select
                id="rec-hours"
                className="select"
                value={o}
                onChange={(e) => s(e.target.value)}
              >
                <option value="any">Any Length</option>
                <option value="short">Short (Under 12 hrs)</option>
                <option value="medium">Medium (10–35 hrs)</option>
                <option value="long">Long (30+ hrs)</option>
              </select>
            </div>
            <div>
              <label className="label" htmlFor="rec-rating">
                {'Minimum Rating: '}
                <span
                  style={{
                    color: 'var(--accent)',
                  }}
                >
                  {i}
                </span>
              </label>
              <input
                id="rec-rating"
                type="range"
                min={65}
                max={95}
                step={1}
                value={i}
                onChange={(e) => a(Number(e.target.value))}
                style={{
                  width: '100%',
                  accentColor: '#c8ff2e',
                  marginTop: 10,
                }}
              />
            </div>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 18,
          }}
        >
          <h2
            style={{
              fontSize: '1.35rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <SparklesIcon size={18} color="var(--accent)" />
            {f.length}
            {' Recommended Games'}
          </h2>
          {f.length > 0 && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                t('All');
                r('All');
                a(75);
                s('any');
              }}
            >
              Reset Preferences
            </button>
          )}
        </div>
        {f.length === 0 ? (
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
              No matches for those constraints
            </h3>
            <p className="muted">
              Try lowering the minimum rating or setting playing time to Any
              Length.
            </p>
          </div>
        ) : (
          <div className="games-grid">
            {f.slice(0, 9).map((e) => {
              let t = p?.id === e.id;
              return (
                <motion.article
                  key={e.id}
                  layout
                  className="game-card"
                  style={{
                    borderColor: t ? 'var(--accent)' : undefined,
                  }}
                  onClick={() => l(e.id)}
                >
                  <GameCard game={e} height={160} />
                  <div
                    style={{
                      padding: 16,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                      flex: 1,
                    }}
                  >
                    <h3
                      style={{
                        fontSize: '1.05rem',
                      }}
                    >
                      {e.name}
                    </h3>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 5,
                      }}
                    >
                      {(e.genres || []).slice(0, 2).map((e) => (
                        <span
                          key={e}
                          className="badge"
                          style={{
                            fontSize: '0.72rem',
                            padding: '2px 8px',
                          }}
                        >
                          {e}
                        </span>
                      ))}
                    </div>
                    <p
                      className="muted"
                      style={{
                        fontSize: '0.84rem',
                        flex: 1,
                      }}
                    >
                      {e.summary.slice(0, 96)}...
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '0.8rem',
                      }}
                      className="mono"
                    >
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <StarIcon size={13} color="var(--accent)" />
                        {e.rating.toFixed(1)}
                      </span>
                      <span
                        className="subtle"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <ClockIcon size={12} />
                        {e.mainHours ? `${e.mainHours}h` : 'N/A'}
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
        {p && m.length > 0 && (
          <div
            style={{
              marginTop: 48,
            }}
          >
            <div className="divider" />
            <div
              style={{
                marginBottom: 20,
              }}
            >
              <div className="page-eyebrow">
                <GitCompareArrowsIcon size={14} />
                {' Similar to '}
                {p.name}
              </div>
              <h2
                style={{
                  fontSize: '1.45rem',
                }}
              >
                Because you selected this match
              </h2>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 16,
              }}
            >
              {m.map((e) => (
                <div
                  key={e.game.id}
                  className="surface"
                  style={{
                    padding: 18,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 8,
                    }}
                  >
                    <h3
                      style={{
                        fontSize: '1.02rem',
                      }}
                    >
                      {e.game.name}
                    </h3>
                    <span className="badge badge-cyan mono">
                      {e.overallScore}%
                    </span>
                  </div>
                  <p
                    className="muted"
                    style={{
                      fontSize: '0.83rem',
                      marginBottom: 10,
                    }}
                  >
                    {e.game.summary.slice(0, 100)}...
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 6,
                    }}
                  >
                    {e.sharedGenres.length > 0 ? (
                      e.sharedGenres.map((e) => (
                        <span
                          key={e}
                          className="badge badge-accent"
                          style={{
                            fontSize: '0.72rem',
                          }}
                        >
                          {e}
                        </span>
                      ))
                    ) : (
                      <span
                        className="subtle mono"
                        style={{
                          fontSize: '0.74rem',
                        }}
                      >
                        Summary token overlap
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
