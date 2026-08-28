import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import usePlayerStore from '../store/usePlayerStore';

const CARD_COUNT = 7;
const ARC_RADIUS = 7;
const ARC_SPREAD = Math.PI * 0.7;

function getCardPosition(index) {
  const angle = -ARC_SPREAD / 2 + (index / (CARD_COUNT - 1)) * ARC_SPREAD;
  return new THREE.Vector3(
    Math.sin(angle) * ARC_RADIUS,
    0,
    Math.cos(angle) * ARC_RADIUS
  );
}

const DEFAULT_LOOK = new THREE.Vector3(0, 0, 0);
const LERP_FACTOR = 0.04;

export default function CameraRig() {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(({ clock }) => {
    const selectedIndex = usePlayerStore.getState().selectedIndex;

    if (selectedIndex !== null) {
      const cardPos = getCardPosition(selectedIndex);
      const dir = cardPos.clone().normalize();
      targetPos.current.copy(cardPos).sub(dir.multiplyScalar(3.5));
      targetPos.current.y = 0.3;
      targetLook.current.copy(cardPos);
    } else {
      const sway = Math.sin(clock.elapsedTime * 0.3) * 0.15;
      targetPos.current.set(
        sway,
        0.5 + Math.sin(clock.elapsedTime * 0.2) * 0.1,
        14
      );
      targetLook.current.copy(DEFAULT_LOOK);
    }

    camera.position.lerp(targetPos.current, LERP_FACTOR);
    currentLook.current.lerp(targetLook.current, LERP_FACTOR);
    camera.lookAt(currentLook.current);
  });

  return null;
}

