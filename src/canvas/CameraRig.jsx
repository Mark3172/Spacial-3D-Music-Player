import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import usePlayerStore from '../store/usePlayerStore';

const VISIBLE = 7;
const ARC_RADIUS = 7;
const ARC_SPREAD = Math.PI * 0.72;

function getSlotPosition(slotIndex) {
  const angle =
    -ARC_SPREAD / 2 + (slotIndex / (VISIBLE - 1)) * ARC_SPREAD;
  return new THREE.Vector3(
    Math.sin(angle) * ARC_RADIUS,
    0,
    Math.cos(angle) * ARC_RADIUS
  );
}

const LERP = 0.045;

export default function CameraRig() {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0.5, 14));
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(({ clock }) => {
    const { selectedIndex, currentIndex, tracks } =
      usePlayerStore.getState();
    const t = clock.elapsedTime;

    if (selectedIndex !== null) {
      // Determine which slot the selected card occupies
      const mid = Math.floor(VISIBLE / 2);
      const offset =
        ((selectedIndex - currentIndex + tracks.length + mid) %
          tracks.length) -
        mid;
      const slot = Math.max(0, Math.min(VISIBLE - 1, offset + mid));
      const cardPos = getSlotPosition(slot);

      // Fly in toward selected card
      const dir = cardPos.clone().normalize();
      targetPos.current.copy(cardPos).sub(dir.multiplyScalar(3.2));
      targetPos.current.y = 0.25;
      targetLook.current.copy(cardPos);
    } else {
      // Default overview with gentle sway
      const sx = Math.sin(t * 0.25) * 0.2;
      const sy = Math.sin(t * 0.18) * 0.08;
      targetPos.current.set(sx, 0.5 + sy, 14);
      targetLook.current.set(0, 0, 0);
    }

    camera.position.lerp(targetPos.current, LERP);
    currentLook.current.lerp(targetLook.current, LERP);
    camera.lookAt(currentLook.current);
  });

  return null;
}
