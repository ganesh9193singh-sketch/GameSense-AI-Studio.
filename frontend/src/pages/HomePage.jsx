import { Link, useNavigate } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRightIcon,
  BookOpenIcon,
  ClockIcon,
  CompassIcon,
  SearchIcon,
  SmartphoneIcon,
  StarIcon,
  ZapIcon,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import {
  JE,
  aie,
  datasetSummary,
  featuredGames,
  iie,
  qE,
} from '../data/gameData.js';
import { HeroScene } from '../components/HeroScene.jsx';
import { CinematicShowcase } from '../components/CinematicShowcase.jsx';
import { DiscArchive } from '../components/DiscArchive.jsx';
import { TiltCard } from '../components/TiltCard.jsx';
import { GameCard } from '../components/GameCard.jsx';
import { HistoryTimeline } from '../components/HistoryTimeline.jsx';
import { WorldGallery } from '../components/WorldGallery.jsx';
import { SITE_URL } from '../components/QrModal.jsx';

export function HomePage() {
  let e = useNavigate();
  let [t, n] = useState('');
  let r = useMemo(() => {
    let e = t.trim().toLowerCase();
    return e
      ? featuredGames
          .filter(
            (t) =>
              t.name.toLowerCase().includes(e) ||
              (t.genres || []).some((t) => t.toLowerCase().includes(e)),
          )
          .slice(0, 5)
      : [];
  }, [t]);
  return (
    <div>
      <section
        className="hero"
        style={{
          background:
            'linear-gradient(180deg, rgba(5,5,10,0.35) 0%, rgba(5,5,10,0.62) 78%, rgba(5,5,10,0.88) 100%)',
        }}
      >
        <div className="container">
          <div className="hero-grid">
            <motion.div
              initial={{
                opacity: 0,
                y: 24,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div
                className="mono"
                style={{
                  fontSize: '0.74rem',
                  letterSpacing: '0.16em',
                  color: 'var(--accent)',
                  marginBottom: 16,
                }}
              >
                STUDIO EDITION // DEEP GALAXY ARCHIVE
              </div>
              <h1 className="hero-title heading-3d">
                {'GameSense '}
                <span className="accent">AI Studio.</span>
              </h1>
              <p className="hero-subtitle">
                A ground-up interactive gaming archive pairing{' '}
                <strong>
                  {datasetSummary.gamesDataset.totalRows.toLocaleString()}
                </strong>
                {' PC games (68,795 unique),'}{' '}
                <strong>{qE.toLocaleString()}</strong>
                {' labeled Steam reviews, a '}
                <strong>3D optical disc archive</strong>
                {', and a dedicated hub for teachers & developers.'}
              </p>
              <div
                style={{
                  position: 'relative',
                  maxWidth: 490,
                  marginBottom: 24,
                }}
              >
                <SearchIcon
                  size={17}
                  style={{
                    position: 'absolute',
                    left: 16,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-subtle)',
                    zIndex: 2,
                  }}
                />
                <input
                  type="text"
                  className="input"
                  style={{
                    paddingLeft: 44,
                    paddingRight: 18,
                    height: 50,
                    borderRadius: 999,
                    background: 'rgba(14, 15, 20, 0.92)',
                  }}
                  placeholder="Search a game name or genre..."
                  value={t}
                  onChange={(e) => n(e.target.value)}
                  aria-label="Instant game search"
                />
                {r.length > 0 && (
                  <div
                    className="surface-elevated"
                    style={{
                      position: 'absolute',
                      top: 58,
                      left: 0,
                      right: 0,
                      zIndex: 30,
                      padding: 8,
                      boxShadow: '0 24px 60px rgba(0,0,0,0.72)',
                    }}
                  >
                    {r.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() =>
                          e('/similar', {
                            state: {
                              gameId: t.id,
                            },
                          })
                        }
                        style={{
                          width: '100%',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '10px 12px',
                          borderRadius: 10,
                          border: 'none',
                          background: 'transparent',
                          color: 'var(--text)',
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        <span>
                          <strong
                            style={{
                              fontSize: '0.9rem',
                              display: 'block',
                            }}
                          >
                            {t.name}
                          </strong>
                          <span
                            className="subtle mono"
                            style={{
                              fontSize: '0.72rem',
                            }}
                          >
                            {(t.genres || []).slice(0, 2).join(' • ')}
                          </span>
                        </span>
                        <span
                          className="badge badge-accent mono"
                          style={{
                            fontSize: '0.72rem',
                          }}
                        >
                          {t.rating.toFixed(1)}
                          {' →'}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 12,
                }}
              >
                <Link to="/explore" className="btn btn-primary">
                  <CompassIcon size={17} />
                  Open Catalog
                </Link>
                <Link to="/hub" className="btn btn-secondary">
                  <BookOpenIcon size={16} />
                  {'Teacher & Dev Hub'}
                  <ArrowRightIcon size={15} />
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.75,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <HeroScene />
            </motion.div>
          </div>
          <div className="stats-strip">
            <div className="stat-card">
              <div className="stat-value">68,796</div>
              <div className="stat-label">PC Games (68,795 unique)</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{qE.toLocaleString()}</div>
              <div className="stat-label">Labeled Reviews (3 Splits)</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">91.6%</div>
              <div className="stat-label">Test Accuracy (LogReg)</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">0.835</div>
              <div className="stat-label">Test Macro-F1 (Val: 0.837)</div>
            </div>
          </div>
          <div
            className="surface"
            style={{
              marginTop: 18,
              padding: '15px 22px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
              background: 'rgba(17,18,24,0.82)',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.86rem',
                fontWeight: 600,
              }}
            >
              <ZapIcon size={15} color="var(--accent)" />
              Quick Jump:
            </div>
            <div className="chip-group">
              {aie.map((t) => (
                <button
                  key={t.label}
                  type="button"
                  className="chip"
                  onClick={() =>
                    e('/explore', {
                      state: {
                        presetGenre: t.genre,
                        presetMinRating: t.minRating,
                      },
                    })
                  }
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CinematicShowcase />
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          {[...JE, ...JE].map((e, t) => (
            <span key={t} className="marquee-item">
              {e}
              <span className="marquee-dot" />
            </span>
          ))}
        </div>
      </div>
      <DiscArchive games={featuredGames} />
      <section
        style={{
          padding: '78px 0 64px',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 16,
              marginBottom: 30,
            }}
          >
            <div>
              <div className="page-eyebrow">
                {'Unique Character & World Cards'}
              </div>
              <h2
                className="heading-3d"
                style={{
                  fontSize: 'clamp(1.8rem, 3.2vw, 2.7rem)',
                  fontWeight: 700,
                }}
              >
                Featured PC Titles
              </h2>
            </div>
            <Link to="/explore" className="btn btn-secondary btn-sm">
              {'Explore All '}
              {featuredGames.length}
              {' Titles '}
              <ArrowRightIcon size={14} />
            </Link>
          </div>
          <div className="games-grid">
            {iie.map((e) => (
              <TiltCard
                key={e.id}
                className="game-card"
                style={{
                  height: '100%',
                }}
              >
                <Link
                  to="/explore"
                  state={{
                    openGameId: e.id,
                  }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                    height: '100%',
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
                        fontSize: '1.12rem',
                        lineHeight: 1.24,
                      }}
                    >
                      {e.name}
                    </h3>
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
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingTop: 8,
                        borderTop: '1px solid var(--border)',
                      }}
                    >
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.78rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                        }}
                      >
                        <StarIcon size={13} color="var(--accent)" />
                        {e.rating.toFixed(1)}
                      </span>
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
                        {e.mainHours ? `${e.mainHours}h` : 'PC'}
                      </span>
                    </div>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
      <HistoryTimeline />
      <WorldGallery />
      <section
        style={{
          padding: '72px 0 88px',
        }}
      >
        <div className="container">
          <div
            className="surface"
            style={{
              padding: '36px 32px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 28,
              background:
                'radial-gradient(circle at 85% 50%, rgba(245,196,81,0.12), transparent 60%), var(--bg-card)',
            }}
          >
            <div
              style={{
                maxWidth: 520,
              }}
            >
              <div
                className="badge badge-accent"
                style={{
                  marginBottom: 14,
                }}
              >
                <SmartphoneIcon size={13} />
                {' Open on Mobile'}
              </div>
              <h2
                className="heading-3d"
                style={{
                  fontSize: 'clamp(1.7rem, 3vw, 2.4rem)',
                  marginBottom: 12,
                }}
              >
                Scan to Launch GameSense AI on Your Phone
              </h2>
              <p
                className="muted"
                style={{
                  fontSize: '0.96rem',
                  marginBottom: 20,
                }}
              >
                Share this QR code during your competition presentation so
                teachers, judges, and developers can explore the live site
                directly from their own devices.
              </p>
              <Link to="/hub" className="btn btn-primary btn-sm">
                {'Open Teacher & Dev Hub '}
                <ArrowRightIcon size={14} />
              </Link>
            </div>
            <div
              style={{
                padding: 14,
                borderRadius: 20,
                background: '#f4f2ec',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
              }}
            >
              <QRCodeSVG
                value={SITE_URL}
                size={148}
                bgColor="#f4f2ec"
                fgColor="#070709"
                level="M"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
