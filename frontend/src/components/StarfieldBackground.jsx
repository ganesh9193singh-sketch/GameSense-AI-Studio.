import { useEffect, useRef } from 'react';

export function StarfieldBackground() {
  let e = useRef(null);
  useEffect(() => {
    let t = e.current;
    if (!t) return;
    let n = t.getContext('2d');
    if (!n) return;
    let r;
    let i = (t.width = window.innerWidth);
    let a = (t.height = window.innerHeight);
    let o = Array.from(
      {
        length: 280,
      },
      () => ({
        x: (Math.random() - 0.5) * i * 1.6,
        y: (Math.random() - 0.5) * a * 1.6,
        z: Math.random() * i,
        hue:
          Math.random() > 0.72
            ? '#5eead4'
            : Math.random() > 0.85
              ? '#f5c451'
              : '#e2e8f0',
      }),
    );
    let s = () => {
      i = t.width = window.innerWidth;
      a = t.height = window.innerHeight;
    };
    window.addEventListener('resize', s);
    let c = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let l = () => {
      n.fillStyle = '#05050a';
      n.fillRect(0, 0, i, a);
      let e = n.createRadialGradient(
        i * 0.25,
        a * 0.3,
        10,
        i * 0.25,
        a * 0.3,
        i * 0.55,
      );
      e.addColorStop(0, 'rgba(88, 28, 135, 0.22)');
      e.addColorStop(1, 'rgba(5, 5, 10, 0)');
      n.fillStyle = e;
      n.fillRect(0, 0, i, a);
      let t = n.createRadialGradient(
        i * 0.78,
        a * 0.65,
        10,
        i * 0.78,
        a * 0.65,
        i * 0.5,
      );
      t.addColorStop(0, 'rgba(14, 116, 144, 0.2)');
      t.addColorStop(1, 'rgba(5, 5, 10, 0)');
      n.fillStyle = t;
      n.fillRect(0, 0, i, a);
      let s = i / 2;
      let u = a / 2;
      let d = c ? 0.4 : 3.2;
      for (let e = 0; e < o.length; e++) {
        let t = o[e];
        t.z -= d;
        t.z <= 2 &&
          ((t.x = (Math.random() - 0.5) * i * 1.6),
          (t.y = (Math.random() - 0.5) * a * 1.6),
          (t.z = i));
        let r = 320 / t.z;
        let l = t.x * r + s;
        let f = t.y * r + u;
        if (l < -20 || l > i + 20 || f < -20 || f > a + 20) continue;
        let p = Math.max(0.5, (1 - t.z / i) * 2.8);
        let m = Math.min(1, (1 - t.z / i) * 1.25);
        if (
          (n.beginPath(),
          n.arc(l, f, p, 0, Math.PI * 2),
          (n.fillStyle = t.hue),
          (n.globalAlpha = m),
          n.fill(),
          !c && t.z < i * 0.45)
        ) {
          let e = 320 / (t.z + 16);
          let r = t.x * e + s;
          let i = t.y * e + u;
          n.beginPath();
          n.moveTo(r, i);
          n.lineTo(l, f);
          n.strokeStyle = t.hue;
          n.lineWidth = p * 0.7;
          n.globalAlpha = m * 0.45;
          n.stroke();
        }
      }
      n.globalAlpha = 1;
      r = requestAnimationFrame(l);
    };
    l();
    return () => {
      cancelAnimationFrame(r);
      window.removeEventListener('resize', s);
    };
  }, []);
  return (
    <canvas
      ref={e}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none',
      }}
    />
  );
}
