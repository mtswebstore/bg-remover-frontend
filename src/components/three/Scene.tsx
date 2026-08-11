import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../../hooks/useTheme';

/**
 * Ambient 3D backdrop for the hero/global background.
 *
 * Design intent: this scene stays QUIET. The scissors + cut-line seam are
 * the page's signature visual (rule #6); this layer exists only to add
 * depth/atmosphere behind it — slow-drifting glass planes and a sparse
 * particle field, dimmed opacity, no competing motion or color.
 *
 * Performance (rule #16/#20):
 *  - Device-aware particle count and DPR cap.
 *  - Geometry/materials created once via useMemo, disposed on unmount by R3F.
 *  - Respects prefers-reduced-motion by freezing the animation loop.
 */

function isLowPowerDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const cores = navigator.hardwareConcurrency ?? 4;
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  return cores <= 4 || isCoarsePointer;
}

function GlassPlanes({ reduced, opacity }: { reduced: boolean; opacity: number }) {
  const groupRef = useRef<THREE.Group>(null);

  const planes = useMemo(
    () => [
      { position: [-2.4, 0.6, -2], rotation: [0.2, 0.4, 0.1], scale: 1.6, color: '#6FCBFA' },
      { position: [2.6, -0.8, -3.5], rotation: [-0.15, -0.3, 0.05], scale: 2.1, color: '#1E2A9E' },
      { position: [0.4, 1.6, -4.5], rotation: [0.1, 0.15, -0.1], scale: 1.3, color: '#A9E2FC' },
    ],
    [],
  );

  useFrame((state) => {
    if (reduced || !groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.children.forEach((child, i) => {
      child.position.y += Math.sin(t * 0.15 + i) * 0.0006;
      child.rotation.z += 0.0004;
    });
  });

  return (
    <group ref={groupRef}>
      {planes.map((p, i) => (
        <mesh key={i} position={p.position as [number, number, number]} rotation={p.rotation as [number, number, number]} scale={p.scale}>
          <planeGeometry args={[1.4, 1.9]} />
          <meshBasicMaterial color={p.color} transparent opacity={opacity} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

function ParticleField({ count, reduced, opacity }: { count: number; reduced: boolean; opacity: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (reduced || !pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.01;
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3}>
      <PointMaterial color="#6FCBFA" size={0.02} sizeAttenuation transparent opacity={opacity} depthWrite={false} />
    </Points>
  );
}

export default function Scene() {
  const { theme } = useTheme();
  const reduced = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );
  const lowPower = useMemo(() => isLowPowerDevice(), []);
  const particleCount = lowPower ? 250 : 700;
  const dpr: [number, number] = lowPower ? [1, 1.2] : [1, 1.8];

  // Faint brand-blue shapes read fine against the original black backdrop but
  // wash out against the light theme's near-white background, so bump their
  // opacity a bit in light mode to keep the same felt presence.
  const planeOpacity = theme === 'light' ? 0.09 : 0.05;
  const particleOpacity = theme === 'light' ? 0.5 : 0.35;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={dpr}
        gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <GlassPlanes reduced={reduced} opacity={planeOpacity} />
          <ParticleField count={particleCount} reduced={reduced} opacity={particleOpacity} />
        </Suspense>
      </Canvas>
    </div>
  );
}