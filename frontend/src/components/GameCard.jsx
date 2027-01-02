import {
  CompassIcon,
  CpuIcon,
  CrosshairIcon,
  FlameIcon,
  GaugeIcon,
  PuzzleIcon,
  ShieldIcon,
  SparklesIcon,
  SwordIcon,
  TrophyIcon,
} from 'lucide-react';
import { Component, useMemo } from 'react';

export var GENRE_THEMES = {
  RPG: {
    img: '/images/gallery-fantasy.jpg',
    hue: 'hue-rotate(0deg)',
    icon: SwordIcon,
    archetype: 'Vanguard Knight',
    color: '#c4b5fd',
  },
  Shooter: {
    img: '/images/gallery-cyber.jpg',
    hue: 'hue-rotate(-10deg)',
    icon: CrosshairIcon,
    archetype: 'Cyber Operative',
    color: '#fbbf24',
  },
  Adventure: {
    img: '/images/gallery-scifi.jpg',
    hue: 'hue-rotate(0deg)',
    icon: CompassIcon,
    archetype: 'Star Explorer',
    color: '#5eead4',
  },
  Strategy: {
    img: '/images/hero-bg.jpg',
    hue: 'hue-rotate(15deg)',
    icon: ShieldIcon,
    archetype: 'Grand Tactician',
    color: '#f5c451',
  },
  Indie: {
    img: '/images/gallery-fantasy.jpg',
    hue: 'hue-rotate(42deg)',
    icon: SparklesIcon,
    archetype: 'Indie Artisan',
    color: '#fda4af',
  },
  Racing: {
    img: '/images/gallery-racing.jpg',
    hue: 'hue-rotate(0deg)',
    icon: GaugeIcon,
    archetype: 'Apex Pilot',
    color: '#f5c451',
  },
  Simulator: {
    img: '/images/gallery-scifi.jpg',
    hue: 'hue-rotate(30deg)',
    icon: CpuIcon,
    archetype: 'Systems Engineer',
    color: '#7dd3fc',
  },
  Puzzle: {
    img: '/images/hero-bg.jpg',
    hue: 'hue-rotate(-28deg)',
    icon: PuzzleIcon,
    archetype: 'Mind Architect',
    color: '#d8b4fe',
  },
  Platform: {
    img: '/images/gallery-racing.jpg',
    hue: 'hue-rotate(60deg)',
    icon: FlameIcon,
    archetype: 'Parkour Runner',
    color: '#6ee7b7',
  },
  Sport: {
    img: '/images/gallery-racing.jpg',
    hue: 'hue-rotate(120deg)',
    icon: TrophyIcon,
    archetype: 'Arena Champion',
    color: '#fde047',
  },
};
export function getGenreTheme(e = '') {
  let t = 0;
  for (let n = 0; n < e.length; n++)
    ((t = (t << 5) - t + e.charCodeAt(n)), (t |= 0));
  return Math.abs(t);
}
export function GameCard({ game, height = 186, hideRating = false }) {
  let r = useMemo(() => {
    let t = game.genres?.[0] || 'Adventure';
    let n = GENRE_THEMES[t] || GENRE_THEMES.Adventure;
    let r = getGenreTheme(`${game.id}-${game.name}`);
    let i = 25 + (r % 50);
    let a = 20 + ((r >> 2) % 50);
    let o = (r % 24) - 12;
    let s = (game.name || 'GS')
      .replace(/[^A-Za-z0-9 ]/g, '')
      .split(/\s+/)
      .slice(0, 2)
      .map((e) => e[0])
      .join('')
      .toUpperCase();
    return {
      ...n,
      objPosX: i,
      objPosY: a,
      extraHue: o,
      initials: s,
      primary: t,
    };
  }, [game.id, game.name, game.genres]);
  let Component = r.icon;
  return (
    <div
      style={{
        position: 'relative',
        height: height,
        width: '100%',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border)',
        background: '#090a0e',
      }}
    >
      <img
        src={r.img}
        alt={`${game.name} world art`}
        loading="lazy"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: `${r.objPosX}% ${r.objPosY}%`,
          filter: `${r.hue} contrast(1.06) brightness(0.72)`,
          display: 'block',
          transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(7,7,9,0.28) 0%, rgba(7,7,9,0.18) 40%, rgba(17,18,24,0.96) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 12,
          left: 12,
          right: 12,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 2,
        }}
      >
        <span
          className="mono"
          style={{
            fontSize: '0.66rem',
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
            color: '#f4f2ec',
            background: 'rgba(7,7,9,0.72)',
            border: '1px solid rgba(244,242,236,0.16)',
            padding: '4px 9px',
            borderRadius: 999,
            backdropFilter: 'blur(6px)',
          }}
        >
          {r.primary}
        </span>
        {!hideRating && (
          <span
            className="mono"
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              color: r.color,
              background: 'rgba(7,7,9,0.78)',
              border: `1px solid ${r.color}55`,
              padding: '4px 9px',
              borderRadius: 999,
              backdropFilter: 'blur(6px)',
            }}
          >
            {game.rating ? game.rating.toFixed(1) : 'N/A'}
          </span>
        )}
      </div>
      <div
        style={{
          position: 'absolute',
          left: 14,
          right: 14,
          bottom: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 2,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 9,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              background: 'rgba(7,7,9,0.8)',
              border: `1px solid ${r.color}66`,
              color: r.color,
              display: 'grid',
              placeItems: 'center',
              backdropFilter: 'blur(6px)',
            }}
          >
            <Component size={16} />
          </div>
          <div>
            <div
              className="mono"
              style={{
                fontSize: '0.62rem',
                color: r.color,
                letterSpacing: '0.08em',
              }}
            >
              {r.archetype.toUpperCase()}
            </div>
            <div
              className="mono"
              style={{
                fontSize: '0.68rem',
                color: 'rgba(244,242,236,0.7)',
              }}
            >
              UNIT #{game.id}
            </div>
          </div>
        </div>
        <span
          className="font-display"
          style={{
            fontSize: '1.35rem',
            fontWeight: 800,
            color: 'rgba(244,242,236,0.18)',
            letterSpacing: '-0.04em',
          }}
        >
          {r.initials}
        </span>
      </div>
    </div>
  );
}
