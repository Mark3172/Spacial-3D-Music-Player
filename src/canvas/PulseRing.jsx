import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function PulseRing({ color = '#fff', isActive = false }) {
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();

  useFrame(({ clock }) => {
    if (!isActive) return;
    const t = clock.elapsedTime;

    const bass = Math.sin(t * 2.0) * 0.12 + 1;
    const mid = Math.sin(t * 3.5 + 1.2) * 0.08 + 1;
    const treble = Math.sin(t * 5.0 + 2.4) * 0.05 + 1;

    if (ring1.current) {
      ring1.current.scale.setScalar(bass);
      ring1.current.rotation.z = t * 0.3;
    }
    if (ring2.current) {
      ring2.current.scale.setScalar(mid);
      ring2.current.rotation.z = -t * 0.2;
    }
    if (ring3.current) {
      ring3.current.scale.setScalar(treble);
      ring3.current.rotation.z = t * 0.5;
    }
  });

  if (!isActive) return null;

  const col = new THREE.Color(color);

  return (
    <group position={[0, 0, -0.15]}>
      <mesh ref={ring1}>
        <torusGeometry args={[1.8, 0.03, 16, 64]} />
        <meshBasicMaterial color={col} transparent opacity={0.6} toneMapped={false} />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[1.5, 0.02, 16, 64]} />
        <meshBasicMaterial color={col} transparent opacity={0.4} toneMapped={false} />
      </mesh>
      <mesh ref={ring3}>
        <torusGeometry args={[1.2, 0.015, 16, 64]} />
        <meshBasicMaterial color={col} transparent opacity={0.3} toneMapped={false} />
      </mesh>
    </group>
  );
}

