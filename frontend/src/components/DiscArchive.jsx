import { CanvasTexture, MathUtils, SRGBColorSpace, Vector3 } from 'three';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float } from '@react-three/drei';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  Disc3Icon,
  GitCompareArrowsIcon,
  StarIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export var DISC_COLORS = {
  RPG: '#a78bfa',
  Shooter: '#fbbf24',
  Adventure: '#4de2ff',
  Strategy: '#c8ff2e',
  Indie: '#fb7185',
  Simulator: '#38bdf8',
  Puzzle: '#c084fc',
  Platform: '#34d399',
  Racing: '#fb923c',
  Sport: '#4ade80',
};
export function createDiscTexture(e, t) {
  let n = document.createElement('canvas');
  n.width = 512;
  n.height = 512;
  let r = n.getContext('2d');
  let i = r.createRadialGradient(256, 256, 48, 256, 256, 256);
  i.addColorStop(0, '#090b10');
  i.addColorStop(0.26, '#151924');
  i.addColorStop(0.45, t);
  i.addColorStop(0.75, '#121622');
  i.addColorStop(1, '#08090d');
  r.fillStyle = i;
  r.fillRect(0, 0, 512, 512);
  let a = r.createLinearGradient(0, 0, 512, 512);
  a.addColorStop(0, 'rgba(255,255,255,0.0)');
  a.addColorStop(0.42, 'rgba(255,255,255,0.22)');
  a.addColorStop(0.5, 'rgba(77,226,255,0.26)');
  a.addColorStop(0.58, 'rgba(200,255,46,0.18)');
  a.addColorStop(1, 'rgba(255,255,255,0.0)');
  r.fillStyle = a;
  r.fillRect(0, 0, 512, 512);
  for (let e = 82; e <= 246; e += 14)
    (r.beginPath(),
      r.arc(256, 256, e, 0, Math.PI * 2),
      (r.strokeStyle =
        e % 28 == 0 ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.07)'),
      (r.lineWidth = e % 42 == 0 ? 1.8 : 0.9),
      r.stroke());
  r.beginPath();
  r.arc(256, 256, 178, -0.4, 1.8);
  r.strokeStyle = t;
  r.lineWidth = 5;
  r.stroke();
  r.beginPath();
  r.arc(256, 256, 178, 2.7, 4.4);
  r.strokeStyle = '#ffffff';
  r.globalAlpha = 0.55;
  r.lineWidth = 2.5;
  r.stroke();
  r.globalAlpha = 1;
  r.fillStyle = '#f8fafc';
  r.textAlign = 'center';
  r.font = '700 26px "Space Grotesk", sans-serif';
  let o = e.name.length > 20 ? `${e.name.slice(0, 18)}…` : e.name;
  r.fillText(o.toUpperCase(), 256, 118);
  r.font = '600 18px "JetBrains Mono", monospace';
  r.fillStyle = t;
  r.fillText(
    `${(e.genres?.[0] || 'PC GAME').toUpperCase()}  •  ${e.rating.toFixed(1)}`,
    256,
    408,
  );
  r.font = '500 13px "JetBrains Mono", monospace';
  r.fillStyle = 'rgba(248,250,252,0.65)';
  r.fillText(`GAMESENSE ARCHIVE  //  #${e.id}`, 256, 434);
  let s = (e.name || 'GS')
    .replace(/[^A-Za-z0-9 ]/g, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((e) => e[0])
    .join('')
    .toUpperCase();
  r.font = '800 54px "Space Grotesk", sans-serif';
  r.fillStyle = 'rgba(255,255,255,0.16)';
  r.fillText(s, 98, 274);
  r.fillText(s, 414, 274);
  let c = new CanvasTexture(n);
  c.colorSpace = SRGBColorSpace;
  c.needsUpdate = true;
  return c;
}
export function GameDisc({ game, accentColor, active }) {
  let r = useRef();
  let [i, a] = useState(false);
  let o = useMemo(
    () => createDiscTexture(game, accentColor),
    [game, accentColor],
  );
  useEffect(() => () => o.dispose(), [o]);
  useFrame((e, t) => {
    if (!r.current) return;
    let a = e.clock.getElapsedTime();
    r.current.rotation.z -= t * (i ? 2.1 : active ? 0.52 : 0.25);
    let o = 0.22 + e.pointer.y * 0.34;
    let s = Math.sin(a * 0.7) * 0.14 + e.pointer.x * 0.44;
    r.current.rotation.x = MathUtils.lerp(r.current.rotation.x, o, 0.08);
    r.current.rotation.y = MathUtils.lerp(r.current.rotation.y, s, 0.08);
    let c = i ? 1.07 : 1;
    r.current.scale.lerp(new Vector3(c, c, c), 0.1);
  });
  return (
    <Float speed={1.55} rotationIntensity={0.18} floatIntensity={0.34}>
      <group
        ref={r}
        onPointerOver={() => a(true)}
        onPointerOut={() => a(false)}
      >
        <mesh>
          <ringGeometry args={[0.4, 1.88, 96]} />
          <meshPhysicalMaterial
            map={o}
            metalness={0.68}
            roughness={0.18}
            iridescence={0.95}
            iridescenceIOR={1.42}
            iridescenceThicknessRange={[140, 620]}
            side={2}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[1.88, 0.032, 16, 96]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.6}
            metalness={0.85}
            roughness={0.16}
          />
        </mesh>
        <mesh position={[0, 0, 0.01]}>
          <ringGeometry args={[0.24, 0.4, 48]} />
          <meshPhysicalMaterial
            color="#e2e8f0"
            transparent
            opacity={0.55}
            roughness={0.05}
            metalness={0.2}
            side={2}
          />
        </mesh>
        <mesh position={[0, 0, 0.016]}>
          <torusGeometry args={[0.24, 0.02, 12, 48]} />
          <meshStandardMaterial
            color="#1f2937"
            metalness={0.95}
            roughness={0.15}
          />
        </mesh>
      </group>
    </Float>
  );
}
export function DiscArchive({ games }) {
  let t = games.slice(0, 8);
  let [n, r] = useState(0);
  let i = t[n] || t[0];
  let a = DISC_COLORS[i?.genres?.[0]] || '#c8ff2e';
  return i ? (
    <section
      style={{
        padding: '64px 0 84px',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        background:
          'radial-gradient(900px 420px at 50% 0%, rgba(200,255,46,0.05), transparent 65%), #06070a',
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
            marginBottom: 32,
          }}
        >
          <div>
            <div className="page-eyebrow">
              <Disc3Icon size={14} />
              {' Interactive 3D Optical Disc Archive'}
            </div>
            <h2
              className="heading-3d"
              style={{
                fontSize: 'clamp(1.9rem, 3.6vw, 2.9rem)',
                fontWeight: 700,
              }}
            >
              Interactive 3D Game CD Archive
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
              className="mono subtle"
              style={{
                fontSize: '0.8rem',
                marginRight: 6,
              }}
            >
              {'DISC '}
              {String(n + 1).padStart(2, '0')}
              {' / '}
              {String(t.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => r((e) => (e - 1 + t.length) % t.length)}
              className="btn btn-secondary btn-sm"
              aria-label="Previous game disc"
              style={{
                width: 38,
                height: 38,
                padding: 0,
              }}
            >
              <ChevronLeftIcon size={16} />
            </button>
            <button
              type="button"
              onClick={() => r((e) => (e + 1) % t.length)}
              className="btn btn-secondary btn-sm"
              aria-label="Next game disc"
              style={{
                width: 38,
                height: 38,
                padding: 0,
              }}
            >
              <ChevronRightIcon size={16} />
            </button>
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: 28,
            alignItems: 'center',
          }}
        >
          <div
            style={{
              height: 380,
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border)',
              background: `radial-gradient(circle at 50% 48%, ${a}22, rgba(8,9,12,0.9) 70%)`,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Canvas
              camera={{
                position: [0, 0, 4.9],
                fov: 42,
              }}
              dpr={[1, 1.8]}
            >
              <ambientLight intensity={0.75} />
              <directionalLight
                position={[4, 5, 5]}
                intensity={1.9}
                color="#ffffff"
              />
              <pointLight position={[-4, -2, 3]} intensity={1.2} color={a} />
              <pointLight
                position={[3, 2, -2]}
                intensity={0.9}
                color="#4de2ff"
              />
              <GameDisc key={i.id} game={i} accentColor={a} active />
              <ContactShadows
                position={[0, -2.15, 0]}
                opacity={0.48}
                scale={6}
                blur={2.4}
                far={4}
              />
              <Environment preset="studio" />
            </Canvas>
            <div
              className="mono"
              style={{
                position: 'absolute',
                top: 14,
                left: 16,
                right: 16,
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.7rem',
                color: 'var(--text-subtle)',
                pointerEvents: 'none',
              }}
            >
              <span>CUSTOM.DISC // #{i.id}</span>
              <span
                style={{
                  color: a,
                }}
              >
                HOVER TO SPIN
              </span>
            </div>
          </div>
          <div
            className="surface"
            style={{
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 8,
                alignItems: 'center',
              }}
            >
              <span className="badge badge-accent mono">
                <StarIcon size={12} /> {i.rating.toFixed(1)}
                {' / 100'}
              </span>
              {(i.genres || []).slice(0, 2).map((e) => (
                <span key={e} className="badge badge-cyan">
                  {e}
                </span>
              ))}
              {i.mainHours && (
                <span className="badge mono">
                  <ClockIcon size={12} /> {i.mainHours}h main
                </span>
              )}
            </div>
            <h3
              style={{
                fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)',
                lineHeight: 1.12,
              }}
            >
              {i.name}
            </h3>
            <p
              className="muted"
              style={{
                fontSize: '0.94rem',
                lineHeight: 1.7,
              }}
            >
              {i.summary}
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 10,
                paddingTop: 6,
              }}
            >
              <Link
                to="/similar"
                state={{
                  gameId: i.id,
                }}
                className="btn btn-primary btn-sm"
              >
                <GitCompareArrowsIcon size={15} />
                Find Similar Discs
              </Link>
              <Link
                to="/explore"
                state={{
                  openGameId: i.id,
                }}
                className="btn btn-secondary btn-sm"
              >
                Inspect Full Specs
              </Link>
            </div>
          </div>
        </div>
        <div
          style={{
            marginTop: 26,
            display: 'flex',
            gap: 10,
            overflowX: 'auto',
            paddingBottom: 8,
          }}
        >
          {t.map((e, t) => {
            let i = t === n;
            let a = DISC_COLORS[e.genres?.[0]] || '#c8ff2e';
            return (
              <button
                key={e.id}
                type="button"
                onClick={() => r(t)}
                style={{
                  flex: '0 0 auto',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 16px',
                  borderRadius: 999,
                  border: `1px solid ${i ? a : 'var(--border)'}`,
                  background: i ? `${a}18` : 'var(--bg-card)',
                  color: i ? 'var(--text)' : 'var(--text-muted)',
                  cursor: 'pointer',
                  transition: 'all 0.16s ease',
                  whiteSpace: 'nowrap',
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: a,
                    boxShadow: i ? `0 0 10px ${a}` : 'none',
                  }}
                />
                <span
                  className="mono"
                  style={{
                    fontSize: '0.72rem',
                    opacity: 0.7,
                  }}
                >
                  {String(t + 1).padStart(2, '0')}
                </span>
                <span
                  style={{
                    fontSize: '0.84rem',
                    fontWeight: i ? 600 : 500,
                  }}
                >
                  {e.name.length > 24 ? `${e.name.slice(0, 22)}…` : e.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  ) : null;
}
