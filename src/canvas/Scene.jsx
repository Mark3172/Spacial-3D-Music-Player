import { Canvas } from '@react-three/fiber';
import CardCarousel from './CardCarousel';
import CameraRig from './CameraRig';
import Environment from './Environment';
import usePlayerStore from '../store/usePlayerStore';

export default function Scene() {
  const currentIndex = usePlayerStore((s) => s.currentIndex);
  const tracks = usePlayerStore((s) => s.tracks);
  const accentColor = tracks[currentIndex]?.color || '#ffffff';

  return (
    <Canvas
      camera={{ position: [0, 0.5, 14], fov: 50, near: 0.1, far: 200 }}
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: false }}
      style={{ position: 'absolute', inset: 0 }}
    >
      {/* Dim ambient for cinematic depth */}
      <ambientLight intensity={0.1} color="#b0c4de" />

      {/* Key light — cool white from top-left */}
      <spotLight
        position={[-8, 10, 8]}
        angle={0.45}
        penumbra={0.9}
        intensity={1.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
        color="#e0e8ff"
      />

      {/* Fill light — warm from right */}
      <spotLight
        position={[8, 6, 6]}
        angle={0.6}
        penumbra={1}
        intensity={0.5}
        color="#ffe0c0"
      />

      {/* Accent light colored by current track */}
      <pointLight
        position={[0, -2, 6]}
        intensity={0.7}
        distance={15}
        color={accentColor}
      />

      {/* Rim back-light for card silhouettes */}
      <pointLight
        position={[0, 3, -5]}
        intensity={0.3}
        distance={20}
        color="#6060ff"
      />

      <Environment />
      <CardCarousel />
      <CameraRig />
    </Canvas>
  );
}
