import { Component, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MathUtils } from 'three';
import {
  Environment,
  Float,
  OrbitControls,
  Sparkles,
  Stars,
} from '@react-three/drei';
import { createBillboardTexture } from '../utils/createBillboardTexture.js';

export function ProjectCore() {
  let e = useRef();
  let t = useRef();
  let n = useRef();
  let r = useMemo(
    () => createBillboardTexture('#f5c451', '#5eead4', '3D PROJECT CORE'),
    [],
  );
  let i = useMemo(
    () => createBillboardTexture('#5eead4', '#f5c451', 'DATA SCIENCE STUDIO'),
    [],
  );
  useEffect(
    () => () => {
      r.dispose();
      i.dispose();
    },
    [r, i],
  );
  let a = useMemo(() => {
    let e = [];
    for (let t = 0; t < 8; t++) {
      let n = (t / 8) * Math.PI * 2;
      e.push({
        pos: [Math.cos(n) * 2.55, Math.sin(n * 2) * 0.45, Math.sin(n) * 2.1],
        color: t % 2 == 0 ? '#f5c451' : '#5eead4',
        size: t % 3 == 0 ? 0.095 : 0.065,
      });
    }
    return e;
  }, []);
  useFrame((r, i) => {
    let a = r.clock.getElapsedTime();
    if (e.current) {
      let t = Math.sin(a * 0.55) * 0.22 + r.pointer.x * 0.34;
      let n = Math.cos(a * 0.4) * 0.08 - r.pointer.y * 0.2;
      e.current.rotation.y = MathUtils.lerp(e.current.rotation.y, t, 0.06);
      e.current.rotation.x = MathUtils.lerp(e.current.rotation.x, n, 0.06);
    }
    t.current && (t.current.rotation.z += i * 0.28);
    n.current && (n.current.rotation.z -= i * 0.2);
  });
  let o = [-0.14, -0.09, -0.04, 0, 0.04, 0.09, 0.14];
  return (
    <Float speed={1.6} rotationIntensity={0.14} floatIntensity={0.38}>
      <group ref={e} scale={0.95}>
        <mesh>
          <boxGeometry args={[3.52, 1.82, 0.26]} />
          <meshStandardMaterial
            color="#0d0f16"
            metalness={0.88}
            roughness={0.22}
          />
        </mesh>
        {o.map((e, t) => (
          <mesh key={t} position={[0, 0, e]}>
            <boxGeometry args={[3.56, 1.86, 0.015]} />
            <meshStandardMaterial
              color={t === 0 || t === o.length - 1 ? '#f5c451' : '#252a38'}
              emissive={t === 0 || t === o.length - 1 ? '#f5c451' : '#000000'}
              emissiveIntensity={t === 0 || t === o.length - 1 ? 0.45 : 0}
              metalness={0.92}
              roughness={0.18}
            />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.155]}>
          <planeGeometry args={[3.42, 1.72]} />
          <meshStandardMaterial
            map={r}
            metalness={0.32}
            roughness={0.24}
            emissive="#1a1812"
            emissiveIntensity={0.32}
          />
        </mesh>
        <mesh position={[0, 0, -0.155]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[3.42, 1.72]} />
          <meshStandardMaterial
            map={i}
            metalness={0.32}
            roughness={0.24}
            emissive="#0f1b1d"
            emissiveIntensity={0.32}
          />
        </mesh>
        <mesh ref={t} rotation={[Math.PI / 2.25, 0.18, 0]}>
          <torusGeometry args={[2.32, 0.022, 14, 110]} />
          <meshStandardMaterial
            color="#f5c451"
            emissive="#f5c451"
            emissiveIntensity={0.65}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
        <mesh ref={n} rotation={[Math.PI / 2.9, -0.32, 0]}>
          <torusGeometry args={[2.62, 0.015, 12, 110]} />
          <meshStandardMaterial
            color="#5eead4"
            emissive="#5eead4"
            emissiveIntensity={0.55}
            transparent
            opacity={0.78}
          />
        </mesh>
        {a.map((e, t) => (
          <mesh key={t} position={e.pos}>
            <octahedronGeometry args={[e.size, 0]} />
            <meshStandardMaterial
              color={e.color}
              emissive={e.color}
              emissiveIntensity={0.75}
              metalness={0.7}
              roughness={0.18}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}
export var CanvasErrorBoundary = class extends Component {
  constructor(e) {
    super(e);
    this.state = {
      hasError: false,
    };
  }
  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }
  render() {
    return this.state.hasError ? (
      <div
        className="hero-canvas-wrap"
        style={{
          display: 'grid',
          placeItems: 'center',
          padding: 24,
          textAlign: 'center',
        }}
      >
        <div>
          <div
            className="badge badge-accent"
            style={{
              marginBottom: 12,
            }}
          >
            3D Core
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: '2rem',
              color: 'var(--text)',
            }}
          >
            {'GameSense '}
            <span
              style={{
                color: 'var(--accent)',
              }}
            >
              AI Studio
            </span>
          </h2>
        </div>
      </div>
    ) : (
      this.props.children
    );
  }
};
export function HeroScene() {
  return (
    <CanvasErrorBoundary>
      <div
        className="hero-canvas-wrap"
        aria-label="Interactive 3D GameSense AI Studio title emblem"
      >
        <Canvas
          camera={{
            position: [0, 0.15, 5.9],
            fov: 42,
          }}
          dpr={[1, 1.8]}
          gl={{
            antialias: true,
            alpha: true,
            toneMapping: 4,
          }}
        >
          <ambientLight intensity={0.62} />
          <directionalLight
            position={[5, 6, 5]}
            intensity={1.7}
            color="#fff8e8"
          />
          <pointLight position={[-4, -2, 3]} intensity={1.15} color="#5eead4" />
          <pointLight position={[4, 2, 2]} intensity={1.1} color="#f5c451" />
          <Stars
            radius={20}
            depth={25}
            count={700}
            factor={2.1}
            saturation={0}
            fade
            speed={0.8}
          />
          <Sparkles
            count={40}
            scale={5.2}
            size={1.6}
            speed={0.35}
            opacity={0.48}
            color="#f5c451"
          />
          <ProjectCore />
          <Environment preset="night" />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.55}
            maxPolarAngle={Math.PI * 0.72}
            minPolarAngle={Math.PI * 0.28}
          />
        </Canvas>
        <div
          className="mono"
          style={{
            position: 'absolute',
            bottom: 14,
            left: 16,
            right: 16,
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.68rem',
            color: 'var(--text-subtle)',
            pointerEvents: 'none',
          }}
        >
          <span>GAMESENSE.AI // 3D CORE</span>
          <span>DRAG TO ROTATE</span>
        </div>
      </div>
    </CanvasErrorBoundary>
  );
}
