import {
  AwardIcon,
  ChartNoAxesColumnIcon,
  PlayIcon,
  TrendingUpIcon,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Component } from 'react';
import { TiltCard } from './TiltCard.jsx';

export var TIMELINE_ITEMS = [
  {
    code: 'REEL // 01',
    icon: TrendingUpIcon,
    title: '2008 — Peak Console Era',
    metric: '538.1M Units',
    accent: '#c8ff2e',
    bg: 'radial-gradient(circle at 25% 25%, rgba(200,255,46,0.28), #0d1117 70%)',
    desc: 'Total global video game unit sales peaked in 2008 across VGChartz historical records.',
  },
  {
    code: 'REEL // 02',
    icon: AwardIcon,
    title: 'PS2 & Sports Dominance',
    metric: '1,187.5M Sales',
    accent: '#4de2ff',
    bg: 'radial-gradient(circle at 75% 30%, rgba(77,226,255,0.28), #0c1220 70%)',
    desc: 'Sports led all genres while PlayStation 2 topped consoles with 1,027.8M unit sales.',
  },
  {
    code: 'REEL // 03',
    icon: ChartNoAxesColumnIcon,
    title: 'Critics vs. Players',
    metric: 'r = 0.29',
    accent: '#a78bfa',
    bg: 'radial-gradient(circle at 50% 20%, rgba(167,139,250,0.3), #120f1f 70%)',
    desc: 'Weak correlation between critic scores and sales inspired GameSense AI sentiment discovery.',
  },
];
export function HistoryTimeline() {
  return (
    <section
      style={{
        padding: '72px 0 36px',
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
              <PlayIcon size={13} />
              {' Separate VGChartz 2024 Study • Historical Highlights'}
            </div>
            <h2
              className="heading-3d"
              style={{
                fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
                fontWeight: 700,
              }}
            >
              Gaming History in 3D Motion
            </h2>
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 20,
          }}
        >
          {TIMELINE_ITEMS.map((e, t) => {
            let Component = e.icon;
            return (
              <motion.div
                key={e.code}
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
                  amount: 0.25,
                }}
                transition={{
                  duration: 0.45,
                  delay: t * 0.08,
                }}
              >
                <TiltCard
                  className="surface"
                  intensity={10}
                  style={{
                    height: 250,
                    padding: 24,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    background: e.bg,
                    borderColor: `${e.accent}33`,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.72rem',
                        color: e.accent,
                        letterSpacing: '0.1em',
                      }}
                    >
                      {e.code}
                    </span>
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        background: `${e.accent}1f`,
                        border: `1px solid ${e.accent}44`,
                        display: 'grid',
                        placeItems: 'center',
                        color: e.accent,
                      }}
                    >
                      <Component size={18} />
                    </div>
                  </div>
                  <div>
                    <div
                      className="font-display"
                      style={{
                        fontSize: 'clamp(1.6rem, 2.6vw, 2.15rem)',
                        fontWeight: 700,
                        color: '#ffffff',
                        marginBottom: 4,
                        textShadow: `0 4px 20px ${e.accent}44`,
                      }}
                    >
                      {e.metric}
                    </div>
                    <h3
                      style={{
                        fontSize: '1.05rem',
                        marginBottom: 6,
                      }}
                    >
                      {e.title}
                    </h3>
                    <p
                      className="muted"
                      style={{
                        fontSize: '0.84rem',
                        lineHeight: 1.5,
                      }}
                    >
                      {e.desc}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
