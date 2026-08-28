import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { Stars } from '@react-three/drei';
import usePlayerStore from '../store/usePlayerStore';

function FloatingDust() {
  const ref = useRef();
  const currentIndex = usePlayerStore((s) => s.currentIndex);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const tracks = usePlayerStore((s) => s.tracks);
  const accentColor = tracks[currentIndex]?.color || '#ffffff';

  const positions = useMemo(() => {
    const arr = new Float32Array(200 * 3);
    for (let i = 0; i < 200; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 30;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const speed = isPlaying ? 0.08 : 0.02;
    ref.current.rotation.y = clock.elapsedTime * speed;
    ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.1) * 0.1;
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color={accentColor}
        size={0.04}
        sizeAttenuation
        depthWrite={false}
        opacity={isPlaying ? 0.6 : 0.2}
        toneMapped={false}
      />
    </Points>
  );
}

export default function Environment() {
  return (
    <>
      <Stars
        radius={60}
        depth={80}
        count={2000}
        factor={3.5}
        saturation={0}
        fade
        speed={0.4}
      />
      {/* Dark backdrop sphere */}
      <mesh scale={120}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#030308" side={1} />
      </mesh>
      {/* Subtle blue-purple gradient floor */}
      <mesh position={[0, -6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshBasicMaterial
          color="#0a0a1a"
          transparent
          opacity={0.5}
          toneMapped={false}
        />
      </mesh>
      {/* Color-reactive floating particles */}
      <FloatingDust />
    </>
  );
}
