import { useRef, useState } from 'react';

export function TiltCard({
  children,
  className = 'game-card',
  style = {},
  intensity = 8,
  onClick,
  onKeyDown,
  role,
  tabIndex,
}) {
  let c = useRef(null);
  let [l, u] = useState(
    'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
  );
  let [d, f] = useState({
    x: 50,
    y: 50,
    opacity: 0,
  });
  let p = (e) => {
    let t = c.current;
    if (!t) return;
    let n = t.getBoundingClientRect();
    let i = (e.clientX - n.left) / n.width;
    let a = (e.clientY - n.top) / n.height;
    let o = (i - 0.5) * intensity * 2;
    let s = (0.5 - a) * intensity * 1.6;
    u(
      `perspective(900px) rotateX(${s.toFixed(2)}deg) rotateY(${o.toFixed(2)}deg) scale3d(1.015,1.015,1.015)`,
    );
    f({
      x: i * 100,
      y: a * 100,
      opacity: 1,
    });
  };
  let m = () => {
    u('perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    f((e) => ({
      ...e,
      opacity: 0,
    }));
  };
  return (
    <div
      ref={c}
      className={className}
      style={{
        position: 'relative',
        transform: l,
        transformStyle: 'preserve-3d',
        transition:
          'transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, background 0.2s ease',
        willChange: 'transform',
        ...style,
      }}
      onMouseMove={p}
      onMouseLeave={m}
      onClick={onClick}
      onKeyDown={onKeyDown}
      role={role}
      tabIndex={tabIndex}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 2,
          opacity: d.opacity,
          transition: 'opacity 0.2s ease',
          background: `radial-gradient(320px circle at ${d.x}% ${d.y}%, rgba(245, 196, 81, 0.13), transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}
