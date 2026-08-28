import { Canvas } from '@react-three/fiber';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import CardCarousel from './CardCarousel';
import Environment from './Environment';
import usePlayerStore from '../store/usePlayerStore';

const ARC_RADIUS = 7;
const ARC_SPREAD = Math.PI * 0.7;
const VISIBLE_COUNT = 7;

function CameraFocus() {
  const { camera } = useThree();
  const targetPosition = new THREE.Vector3();
  const targetLookAt = new THREE.Vector3();

  useFrame(() => {
    const { activeCardId, currentIndex, tracks } = usePlayerStore.getState();
    const activeIndex = tracks.findIndex((track) => track.id === activeCardId);

    if (activeIndex >= 0) {
      const offset = ((activeIndex - currentIndex + tracks.length + Math.floor(tracks.length / 2)) % tracks.length) - Math.floor(tracks.length / 2);
      const slot = Math.max(-3, Math.min(3, offset)) + 3;
      const angle = -ARC_SPREAD / 2 + (slot / (VISIBLE_COUNT - 1)) * ARC_SPREAD;
      const cardPosition = new THREE.Vector3(
        Math.sin(angle) * ARC_RADIUS,
        0,
        Math.cos(angle) * ARC_RADIUS
      );
      const direction = cardPosition.clone().normalize();
      targetPosition.copy(cardPosition).sub(direction.multiplyScalar(3.2));
      targetPosition.y = 0.25;
      targetLookAt.copy(cardPosition);
    } else {
      targetPosition.set(0, 0.4, 13);
      targetLookAt.set(0, 0, 0);
    }

    camera.position.lerp(targetPosition, 0.06);
    camera.lookAt(targetLookAt);
  });

  return null;
}

export default function Scene() {
  const currentIndex = usePlayerStore((s) => s.currentIndex);
  const tracks = usePlayerStore((s) => s.tracks);
  const accentColor = tracks[currentIndex]?.color || '#ffffff';

  return (
    <Canvas
      camera={{ position: [0, 0.4, 13], fov: 50, near: 0.1, far: 200 }}
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: false }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <ambientLight intensity={0.12} color="#b0c4de" />

      <spotLight
        position={[-8, 10, 8]}
        angle={0.5}
        penumbra={0.8}
        intensity={1.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
        color="#e8e0ff"
      />

      <spotLight
        position={[8, 8, 6]}
        angle={0.6}
        penumbra={1}
        intensity={0.6}
        color="#ffe8d6"
      />

      <pointLight
        position={[0, -2, 5]}
        intensity={0.8}
        distance={15}
        color={accentColor}
      />

      <Environment />
      <CardCarousel />
      <CameraFocus />
    </Canvas>
  );
}

