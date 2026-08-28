import { useRef, useState, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import PulseRing from './PulseRing';
import useAlbumArt from '../hooks/useAlbumArt';

const CARD_WIDTH = 2.4;
const CARD_HEIGHT = 3.0;
const CARD_DEPTH = 0.08;

export default function TrackCard({
  track,
  index,
  position,
  rotation,
  isSelected,
  hasActiveCard,
  isCurrentlyPlaying,
  onClick,
}) {
  const groupRef = useRef();
  const cardRef = useRef();
  const glowRef = useRef();
  const artMeshRef = useRef();
  const [hovered, setHovered] = useState(false);
  const { artUrl } = useAlbumArt(track.title, track.artist);

  useEffect(() => {
    if (!artUrl || !artMeshRef.current) return undefined;
    const texture = new THREE.TextureLoader().load(artUrl);
    artMeshRef.current.material.map = texture;
    artMeshRef.current.material.needsUpdate = true;
    return () => texture.dispose();
  }, [artUrl]);


  const tiltTarget = useRef({ x: 0, y: 0 });
  const currentTilt = useRef({ x: 0, y: 0 });

  const accentColor = useMemo(() => new THREE.Color(track.color), [track.color]);
  const darkColor = useMemo(
    () => new THREE.Color(track.color).multiplyScalar(0.3),
    [track.color]
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    const lerpFactor = 0.08;
    currentTilt.current.x += (tiltTarget.current.x - currentTilt.current.x) * lerpFactor;
    currentTilt.current.y += (tiltTarget.current.y - currentTilt.current.y) * lerpFactor;

    if (cardRef.current) {
      cardRef.current.rotation.x = currentTilt.current.x;
      cardRef.current.rotation.y = currentTilt.current.y;
    }

    if (isCurrentlyPlaying && cardRef.current) {
      const pulse = Math.sin(clock.elapsedTime * 2.5) * 0.015 + 1;
      cardRef.current.scale.setScalar(pulse);
    } else if (cardRef.current) {
      const restingScale = hasActiveCard && !isSelected ? 0.86 : 1;
      cardRef.current.scale.lerp(new THREE.Vector3(restingScale, restingScale, restingScale), 0.05);
    }

    if (artMeshRef.current) {
      const coverPulse = isCurrentlyPlaying
        ? Math.sin(clock.elapsedTime * 2.5) * 0.018 + 1
        : 1;
      artMeshRef.current.scale.setScalar(coverPulse);
    }

    if (glowRef.current) {
      const targetIntensity = isCurrentlyPlaying
        ? 0.8 + Math.sin(clock.elapsedTime * 3) * 0.3
        : hovered
          ? 0.5
          : hasActiveCard && !isSelected
            ? 0.03
            : 0.15;
      glowRef.current.material.opacity +=
        (targetIntensity - glowRef.current.material.opacity) * 0.08;
    }
  });

  const handlePointerMove = (e) => {
    e.stopPropagation();
    const point = e.point;
    if (!groupRef.current) return;

    const worldPos = new THREE.Vector3();
    groupRef.current.getWorldPosition(worldPos);

    const offsetX = (point.x - worldPos.x) / (CARD_WIDTH / 2);
    const offsetY = (point.y - worldPos.y) / (CARD_HEIGHT / 2);

    tiltTarget.current.x = -offsetY * 0.12;
    tiltTarget.current.y = offsetX * 0.12;
  };

  const handlePointerEnter = (e) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerLeave = (e) => {
    e.stopPropagation();
    setHovered(false);
    tiltTarget.current = { x: 0, y: 0 };
    document.body.style.cursor = 'default';
  };

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      <group
        ref={cardRef}
        onClick={(e) => {
          e.stopPropagation();
          onClick(index);
          window.dispatchEvent(new Event('player:play'));
        }}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
      >
        {/* Glow plane behind card */}
        <mesh ref={glowRef} position={[0, 0, -0.1]} scale={[CARD_WIDTH + 0.3, CARD_HEIGHT + 0.3, 1]}>
          <planeGeometry />
          <meshBasicMaterial color={accentColor} transparent opacity={0.15} toneMapped={false} />
        </mesh>

        {/* Card body */}
        <RoundedBox
          args={[CARD_WIDTH, CARD_HEIGHT, CARD_DEPTH]}
          radius={0.08}
          smoothness={4}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color={darkColor} metalness={0.3} roughness={0.6} envMapIntensity={0.5} />
        </RoundedBox>

        {/* Album art color block */}
        <mesh position={[0, 0.3, CARD_DEPTH / 2 + 0.001]}>
          <planeGeometry args={[CARD_WIDTH - 0.3, CARD_HEIGHT - 0.9]} />
          <meshBasicMaterial color={accentColor} toneMapped={false} />
        </mesh>

        <mesh ref={artMeshRef} position={[0, 0.3, CARD_DEPTH / 2 + 0.004]}>
          <planeGeometry args={[CARD_WIDTH - 0.3, CARD_HEIGHT - 0.9]} />
          <meshBasicMaterial color={accentColor} toneMapped={false} />
        </mesh>

        {/* Track title */}
        <Text
          position={[0, -1.05, CARD_DEPTH / 2 + 0.01]}
          fontSize={0.16}
          maxWidth={CARD_WIDTH - 0.4}
          textAlign="center"
          color="#ffffff"
          anchorY="top"
        >
          {track.title}
        </Text>

        {/* Artist */}
        <Text
          position={[0, -1.3, CARD_DEPTH / 2 + 0.01]}
          fontSize={0.11}
          maxWidth={CARD_WIDTH - 0.4}
          textAlign="center"
          color="rgba(255,255,255,0.5)"
          anchorY="top"
        >
          {track.artist}
        </Text>

        {/* Pulse rings */}
        <PulseRing color={track.color} isActive={isCurrentlyPlaying} />

      </group>
    </group>
  );
}

