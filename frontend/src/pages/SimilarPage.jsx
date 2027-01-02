import { useLocation } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { GitCompareArrowsIcon, StarIcon } from 'lucide-react';
import { featuredGames } from '../data/gameData.js';
import { findSimilarGames } from '../utils/recommendations.js';
import { GameCard } from '../components/GameCard.jsx';
import { TiltCard } from '../components/TiltCard.jsx';

export function SimilarPage() {
  let e = useLocation();
  let [t, n] = useState(e.state?.gameId || featuredGames[0]?.id);
  useEffect(() => {
    e.state?.gameId && n(e.state.gameId);
  }, [e.state]);
  let r = useMemo(
    () => featuredGames.find((e) => e.id === Number(t)) || featuredGames[0],
    [t],
  );
  let i = useMemo(() => findSimilarGames(r, featuredGames, 6), [r]);
  return (
    <div className="page-wrap">
      <div className="container">
        <motion.div
          className="page-header"
          initial={{
            opacity: 0,
            y: 14,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.4,
          }}
        >
          <div className="page-eyebrow">Content Similarity Explorer</div>
          <h1 className="page-title heading-3d">Similar Game Discovery</h1>
          <p className="page-subtitle">
            Choose any title from the catalog to inspect genre overlap and
            description similarity scores.
          </p>
        </motion.div>
        <motion.div
          className="surface"
          initial={{
            opacity: 0,
            y: 16,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.45,
          }}
          style={{
            padding: 24,
            marginBottom: 32,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 24,
            alignItems: 'center',
          }}
        >
          <div>
            <label className="label" htmlFor="similar-select">
              Select Seed Game
            </label>
            <select
              id="similar-select"
              className="select"
              value={r?.id}
              onChange={(e) => n(Number(e.target.value))}
            >
              {featuredGames.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name}
                  {' ('}
                  {e.rating.toFixed(1)})
                </option>
              ))}
            </select>
            {r && (
              <div
                style={{
                  marginTop: 18,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 6,
                    marginBottom: 10,
                  }}
                >
                  {(r.genres || []).map((e) => (
                    <span key={e} className="badge badge-cyan">
                      {e}
                    </span>
                  ))}
                  <span className="badge mono">
                    <StarIcon size={12} /> {r.rating.toFixed(1)}
                  </span>
                </div>
                <p
                  className="muted"
                  style={{
                    fontSize: '0.9rem',
                  }}
                >
                  {r.summary}
                </p>
              </div>
            )}
          </div>
          {r && (
            <div
              style={{
                borderRadius: 16,
                overflow: 'hidden',
                border: '1px solid var(--border)',
              }}
            >
              <GameCard game={r} height={210} />
            </div>
          )}
        </motion.div>
        <h2
          style={{
            fontSize: '1.35rem',
            marginBottom: 18,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <GitCompareArrowsIcon size={18} color="var(--accent-2)" />
          {'Closest Matches to '}
          {r?.name}
        </h2>
        <div className="games-grid">
          {i.map((e, t) => (
            <motion.div
              key={e.game.id}
              initial={{
                opacity: 0,
                y: 18,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={{
                duration: 0.36,
                delay: t * 0.055,
              }}
            >
              <TiltCard
                className="surface"
                intensity={7}
                style={{
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  borderRadius: 16,
                }}
              >
                <GameCard game={e.game} height={152} />
                <div
                  style={{
                    padding: 18,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 10,
                    }}
                  >
                    <h3
                      style={{
                        fontSize: '1.05rem',
                        lineHeight: 1.25,
                      }}
                    >
                      {e.game.name}
                    </h3>
                    <span
                      className="badge badge-cyan mono"
                      style={{
                        flexShrink: 0,
                      }}
                    >
                      {e.overallScore}%
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 9,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '0.75rem',
                          marginBottom: 5,
                        }}
                        className="mono"
                      >
                        <span className="muted">Genre Match</span>
                        <span>{e.genreScore}%</span>
                      </div>
                      <div
                        style={{
                          height: 6,
                          borderRadius: 999,
                          background: 'rgba(255,255,255,0.08)',
                          overflow: 'hidden',
                        }}
                      >
                        <motion.div
                          initial={{
                            width: 0,
                          }}
                          animate={{
                            width: `${e.genreScore}%`,
                          }}
                          transition={{
                            duration: 0.6,
                            delay: t * 0.05,
                          }}
                          style={{
                            height: '100%',
                            background:
                              'linear-gradient(90deg, #5eead4, #38bdf8)',
                            borderRadius: 999,
                          }}
                        />
                      </div>
                    </div>
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '0.75rem',
                          marginBottom: 5,
                        }}
                        className="mono"
                      >
                        <span className="muted">Description Match</span>
                        <span>{e.descScore}%</span>
                      </div>
                      <div
                        style={{
                          height: 6,
                          borderRadius: 999,
                          background: 'rgba(255,255,255,0.08)',
                          overflow: 'hidden',
                        }}
                      >
                        <motion.div
                          initial={{
                            width: 0,
                          }}
                          animate={{
                            width: `${e.descScore}%`,
                          }}
                          transition={{
                            duration: 0.6,
                            delay: t * 0.05 + 0.08,
                          }}
                          style={{
                            height: '100%',
                            background:
                              'linear-gradient(90deg, #a78bfa, #5eead4)',
                            borderRadius: 999,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 5,
                      marginTop: 'auto',
                      paddingTop: 6,
                    }}
                  >
                    {e.sharedGenres.map((e) => (
                      <span
                        key={e}
                        className="badge badge-cyan"
                        style={{
                          fontSize: '0.7rem',
                          padding: '2px 8px',
                        }}
                      >
                        {e}
                      </span>
                    ))}
                    {e.sharedGenres.length === 0 && (
                      <span
                        className="subtle mono"
                        style={{
                          fontSize: '0.72rem',
                        }}
                      >
                        Text similarity
                      </span>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
