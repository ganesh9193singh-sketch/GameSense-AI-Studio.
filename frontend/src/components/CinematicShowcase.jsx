import { useEffect, useState } from 'react';
import { FilmIcon, PauseIcon, PlayIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export var SHOWCASE_DURATION = 50,
  SHOWCASE_SLIDES = [
    {
      title: '01 • Midnight Motorsport Drift',
      caption:
        'High-speed night driving through neon-lit horizons — crafted for racing & action fans.',
      image: '/images/gallery-racing.jpg',
      start: 0,
      end: 10,
    },
    {
      title: '02 • Dark Fantasy Citadel',
      caption:
        'Colossal obsidian realms, rich RPG lore, and hundreds of hours of discovery.',
      image: '/images/gallery-fantasy.jpg',
      start: 10,
      end: 20,
    },
    {
      title: '03 • Deep Galaxy Voyage',
      caption:
        'Journey deeper into uncharted exoplanets, sci-fi sagas, and starfield adventures.',
      image: '/images/gallery-scifi.jpg',
      start: 20,
      end: 30,
    },
    {
      title: '04 • Cyberpunk Night Run',
      caption:
        'Rain-soaked futuristic alleys, tactical shooters, and immersive storytelling.',
      image: '/images/gallery-cyber.jpg',
      start: 30,
      end: 40,
    },
    {
      title: '05 • Studio Command Archive',
      caption:
        '68,796 PC games and 26,400 Steam reviews unified in one intelligent gaming platform.',
      image: '/images/hero-bg.jpg',
      start: 40,
      end: 50,
    },
  ];
export function formatTimestamp(e) {
  return `00:${String(Math.floor(e)).padStart(2, '0')}`;
}
export function CinematicShowcase() {
  let [e, t] = useState(0);
  let [n, r] = useState(true);
  useEffect(() => {
    if (!n) return;
    let e = setInterval(() => {
      t((e) => (e + 0.1 >= SHOWCASE_DURATION ? 0 : +(e + 0.1).toFixed(1)));
    }, 100);
    return () => clearInterval(e);
  }, [n]);
  let i = Math.min(SHOWCASE_SLIDES.length - 1, Math.floor(e / 10));
  let a = SHOWCASE_SLIDES[i];
  let o = (e / SHOWCASE_DURATION) * 100;
  return (
    <section
      style={{
        padding: '72px 0',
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
            marginBottom: 24,
          }}
        >
          <div>
            <div className="page-eyebrow">
              <FilmIcon size={14} />
              {' 50-Second Animated Gaming Reel'}
            </div>
            <h2
              className="heading-3d"
              style={{
                fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
                fontWeight: 700,
              }}
            >
              Cinematic World Showcase
            </h2>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <span
              className="mono muted"
              style={{
                fontSize: '0.82rem',
              }}
            >
              {formatTimestamp(e)}
              {' / 00:50'}
            </span>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => r((e) => !e)}
              aria-label={n ? 'Pause reel' : 'Play reel'}
            >
              {n ? <PauseIcon size={14} /> : <PlayIcon size={14} />}
              {n ? 'Pause' : 'Play'}
            </button>
          </div>
        </div>
        <div
          style={{
            position: 'relative',
            height: 'clamp(280px, 46vw, 470px)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            border: '1px solid var(--border-strong)',
            background: '#05050a',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={a.title}
              src={a.image}
              alt={a.title}
              initial={{
                opacity: 0,
                scale: 1.04,
              }}
              animate={{
                opacity: 1,
                scale: n ? 1.12 : 1.05,
              }}
              exit={{
                opacity: 0,
              }}
              transition={{
                opacity: {
                  duration: 0.7,
                },
                scale: {
                  duration: 10,
                  ease: 'linear',
                },
              }}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </AnimatePresence>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(5,5,10,0.18) 0%, rgba(5,5,10,0.22) 50%, rgba(5,5,10,0.92) 100%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 28,
              right: 28,
              bottom: 34,
              zIndex: 2,
            }}
          >
            <div
              className="mono"
              style={{
                fontSize: '0.74rem',
                color: 'var(--accent)',
                letterSpacing: '0.12em',
                marginBottom: 6,
              }}
            >
              {'CHAPTER '}
              {i + 1}
              {' OF 5'}
            </div>
            <h3
              style={{
                fontSize: 'clamp(1.4rem, 3vw, 2.2rem)',
                color: '#fff',
                marginBottom: 6,
              }}
            >
              {a.title}
            </h3>
            <p
              className="muted"
              style={{
                fontSize: '0.94rem',
                maxWidth: 620,
              }}
            >
              {a.caption}
            </p>
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: 6,
              background: 'rgba(255,255,255,0.12)',
              zIndex: 3,
            }}
          >
            <div
              style={{
                width: `${o}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #5eead4, #f5c451)',
                transition: 'width 0.1s linear',
              }}
            />
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            marginTop: 14,
          }}
        >
          {SHOWCASE_SLIDES.map((e, n) => (
            <button
              key={e.title}
              type="button"
              className={`chip${i === n ? ' active' : ''}`}
              onClick={() => t(e.start)}
            >
              {e.title}
              {' ('}
              {formatTimestamp(e.start)})
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
