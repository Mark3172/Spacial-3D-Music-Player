import { Stars } from '@react-three/drei';

export default function Environment() {
  return (
    <>
      <Stars
        radius={50}
        depth={80}
        count={3000}
        factor={4}
        saturation={0}
        fade
        speed={0.5}
      />
    </>
  );
}

