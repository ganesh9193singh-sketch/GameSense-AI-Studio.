import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export function CustomCursor() {
  let [e, t] = useState(false);
  let [n, r] = useState(false);
  let [i, a] = useState(false);
  let o = useSpring(-100, {
    stiffness: 320,
    damping: 28,
    mass: 0.5,
  });
  let s = useSpring(-100, {
    stiffness: 320,
    damping: 28,
    mass: 0.5,
  });
  let c = useSpring(-100, {
    stiffness: 700,
    damping: 35,
  });
  let l = useSpring(-100, {
    stiffness: 700,
    damping: 35,
  });
  useEffect(() => {
    if (typeof window > 'u' || window.matchMedia('(pointer: coarse)').matches)
      return;
    document.body.classList.add('has-custom-cursor');
    let e = (e) => {
      t(true);
      o.set(e.clientX);
      s.set(e.clientY);
      c.set(e.clientX);
      l.set(e.clientY);
    };
    let n = (e) => {
      let t = e.target.closest(
        'a, button, input, select, textarea, [role="button"], .game-card, .chip',
      );
      r(!!t);
    };
    let i = () => a(true);
    let u = () => a(false);
    let d = () => t(false);
    window.addEventListener('mousemove', e);
    window.addEventListener('mouseover', n);
    window.addEventListener('mousedown', i);
    window.addEventListener('mouseup', u);
    document.addEventListener('mouseleave', d);
    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', e);
      window.removeEventListener('mouseover', n);
      window.removeEventListener('mousedown', i);
      window.removeEventListener('mouseup', u);
      document.removeEventListener('mouseleave', d);
    };
  }, [o, s, c, l]);
  return e ? (
    <>
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: o,
          y: s,
          translateX: '-50%',
          translateY: '-50%',
          width: n ? 48 : 30,
          height: n ? 48 : 30,
          borderRadius: '50%',
          border: `1.5px solid ${n ? 'var(--accent)' : 'rgba(245,196,81,0.55)'}`,
          background: n ? 'rgba(245,196,81,0.09)' : 'transparent',
          boxShadow: n ? '0 0 18px rgba(245,196,81,0.28)' : 'none',
          scale: i ? 0.82 : 1,
          pointerEvents: 'none',
          zIndex: 9999,
          transition:
            'width 0.16s ease, height 0.16s ease, background 0.16s ease, border-color 0.16s ease',
        }}
      />
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: c,
          y: l,
          translateX: '-50%',
          translateY: '-50%',
          width: i ? 4 : 6,
          height: i ? 4 : 6,
          borderRadius: '50%',
          background: 'var(--accent)',
          pointerEvents: 'none',
          zIndex: 1e4,
        }}
      />
    </>
  ) : null;
}
