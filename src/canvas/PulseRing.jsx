import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function PulseRing({ color = '#fff', isActive = false }) {
  const groupRef = useRef();
  const rings = useRef([]);

  useFrame(({ clock }) => {
    if (!isActive || !groupRef.current) return;
    const t = clock.elapsedTime;

    // Multi-band pulsing — 4 rings at different frequencies
    const freqs = [1.8, 2.8, 4.2, 5.5];
    const phases = [0, 0.9, 1.8, 2.7];
    const amplitudes = [0.14, 0.10, 0.07, 0.05];

    rings.current.forEach((mesh, i) => {
      if (!mesh) return;
      const scale = Math.sin(t * freqs[i] + phases[i]) * amplitudes[i] + 1;
      mesh.scale.setScalar(scale);
      mesh.rotation.z = t * (i % 2 === 0 ? 0.15 : -0.12) * (1 + i * 0.1);
      // Breathing opacity
      mesh.material.opacity =
        (0.35 - i * 0.06) + Math.sin(t * freqs[i] + phases[i]) * 0.15;
    });

    // Whole group gentle rotation
    groupRef.current.rotation.z = t * 0.05;
  });

  if (!isActive) return null;

  const col = new THREE.Color(color);
  const radii = [1.65, 1.85, 2.1, 2.35];
  const widths = [0.035, 0.025, 0.02, 0.015];

  return (
    <group ref={groupRef} position={[0, 0, -0.12]}>
      {radii.map((r, i) => (
        <mesh
          key={i}
          ref={(el) => { rings.current[i] = el; }}
        >
          <torusGeometry args={[r, widths[i], 16, 100]} />
          <meshBasicMaterial
            color={col}
            transparent
            opacity={0.35 - i * 0.06}
            toneMapped={false}
            depthWrite={false}
          />
        </mesh>
      ))}
      {/* Soft glow halo */}
      <mesh>
        <ringGeometry args={[1.5, 2.5, 64]} />
        <meshBasicMaterial
          color={col}
          transparent
          opacity={0.04}
          toneMapped={false}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
