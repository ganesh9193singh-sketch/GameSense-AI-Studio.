import { ArrowUpRightIcon, ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TiltCard } from './TiltCard.jsx';

export var GAME_WORLDS = [
  {
    title: 'Dark Fantasy & RPG',
    subtitle: 'Epic worlds, deep lore & high-hour campaigns',
    image: '/images/gallery-fantasy.jpg',
    genre: 'RPG',
    accent: '#a78bfa',
  },
  {
    title: 'Midnight Motorsport',
    subtitle: 'High-speed drift, neon tracks & precision handling',
    image: '/images/gallery-racing.jpg',
    genre: 'Racing',
    accent: '#c8ff2e',
  },
  {
    title: 'Deep Space Sci-Fi',
    subtitle: 'Exoplanet exploration, starships & survival',
    image: '/images/gallery-scifi.jpg',
    genre: 'Adventure',
    accent: '#4de2ff',
  },
  {
    title: 'Cyberpunk Action',
    subtitle: 'Rainy neon alleys, tactical combat & futuristic tech',
    image: '/images/gallery-cyber.jpg',
    genre: 'Shooter',
    accent: '#fbbf24',
  },
];
export function WorldGallery() {
  return (
    <section
      style={{
        padding: '64px 0 80px',
        background: '#06070a',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 14,
            marginBottom: 28,
          }}
        >
          <div>
            <div className="page-eyebrow">
              <ImageIcon size={13} />
              {' Visual Art Gallery • Dark Studio Edition'}
            </div>
            <h2
              className="heading-3d"
              style={{
                fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
                fontWeight: 700,
              }}
            >
              Explore Gaming Worlds
            </h2>
          </div>
          <Link to="/explore" className="btn btn-secondary btn-sm">
            {'Browse Full Catalog '}
            <ArrowUpRightIcon size={14} />
          </Link>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 18,
          }}
        >
          {GAME_WORLDS.map((e, t) => (
            <motion.div
              key={e.title}
              initial={{
                opacity: 0,
                y: 18,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.45,
                delay: t * 0.06,
              }}
            >
              <Link
                to="/explore"
                state={{
                  presetGenre: e.genre,
                }}
              >
                <TiltCard
                  className="surface"
                  intensity={9}
                  style={{
                    position: 'relative',
                    height: 260,
                    overflow: 'hidden',
                    borderRadius: 'var(--radius-lg)',
                    borderColor: `${e.accent}33`,
                  }}
                >
                  <img
                    src={e.image}
                    alt={e.title}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.45s ease',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(6,7,10,0.08) 15%, rgba(6,7,10,0.9) 100%)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: 18,
                      right: 18,
                      bottom: 18,
                      zIndex: 3,
                    }}
                  >
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.68rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: e.accent,
                        display: 'inline-block',
                        marginBottom: 4,
                      }}
                    >
                      {e.genre}
                    </span>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      <h3
                        style={{
                          fontSize: '1.18rem',
                          color: '#fff',
                        }}
                      >
                        {e.title}
                      </h3>
                      <ArrowUpRightIcon size={17} color={e.accent} />
                    </div>
                    <p
                      style={{
                        fontSize: '0.8rem',
                        color: 'rgba(243,245,248,0.72)',
                        marginTop: 4,
                      }}
                    >
                      {e.subtitle}
                    </p>
                  </div>
                </TiltCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
