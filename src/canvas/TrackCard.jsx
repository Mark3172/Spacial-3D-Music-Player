import { useRef, useState, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import PulseRing from './PulseRing';
import useAlbumArt from '../hooks/useAlbumArt';

const CARD_W = 2.4;
const CARD_H = 3.0;
const CARD_D = 0.06;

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
  const artRef = useRef();
  const [hovered, setHovered] = useState(false);
  const { artUrl } = useAlbumArt(track.title, track.artist);

  // Load album art texture
  useEffect(() => {
    if (!artUrl || !artRef.current) return undefined;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    const tex = loader.load(artUrl, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
    });
    artRef.current.material.map = tex;
    artRef.current.material.color.set('#ffffff');
    artRef.current.material.needsUpdate = true;
    return () => tex.dispose();
  }, [artUrl]);

  const tiltTarget = useRef({ x: 0, y: 0 });
  const tiltCurrent = useRef({ x: 0, y: 0 });

  const accent = useMemo(() => new THREE.Color(track.color), [track.color]);
  const dark = useMemo(
    () => new THREE.Color(track.color).multiplyScalar(0.25),
    [track.color]
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime;

    // Smooth tilt lerp
    tiltCurrent.current.x +=
      (tiltTarget.current.x - tiltCurrent.current.x) * 0.08;
    tiltCurrent.current.y +=
      (tiltTarget.current.y - tiltCurrent.current.y) * 0.08;

    if (cardRef.current) {
      cardRef.current.rotation.x = tiltCurrent.current.x;
      cardRef.current.rotation.y = tiltCurrent.current.y;
    }

    // Scale: pulse when playing, shrink when background, normal otherwise
    if (cardRef.current) {
      let targetScale = 1;
      if (isCurrentlyPlaying) {
        targetScale = 1 + Math.sin(t * 2.5) * 0.018;
      } else if (hasActiveCard && !isSelected) {
        targetScale = 0.88;
      }
      const s = cardRef.current.scale.x;
      const newS = s + (targetScale - s) * 0.06;
      cardRef.current.scale.setScalar(newS);
    }

    // Glow intensity
    if (glowRef.current) {
      let target = 0.08;
      if (isCurrentlyPlaying) {
        target = 0.5 + Math.sin(t * 3) * 0.2;
      } else if (hovered) {
        target = 0.35;
      } else if (hasActiveCard && !isSelected) {
        target = 0.02;
      }
      glowRef.current.material.opacity +=
        (target - glowRef.current.material.opacity) * 0.07;
    }

    // Floating bob for selected card
    if (groupRef.current && isSelected) {
      groupRef.current.position.y =
        position[1] + Math.sin(t * 1.5) * 0.06;
    } else if (groupRef.current) {
      groupRef.current.position.y +=
        (position[1] - groupRef.current.position.y) * 0.05;
    }
  });

  const handlePointerMove = (e) => {
    e.stopPropagation();
    if (!groupRef.current) return;
    const wp = new THREE.Vector3();
    groupRef.current.getWorldPosition(wp);
    const ox = (e.point.x - wp.x) / (CARD_W / 2);
    const oy = (e.point.y - wp.y) / (CARD_H / 2);
    tiltTarget.current.x = -oy * 0.15;
    tiltTarget.current.y = ox * 0.15;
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
        onPointerEnter={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerLeave={(e) => {
          e.stopPropagation();
          setHovered(false);
          tiltTarget.current = { x: 0, y: 0 };
          document.body.style.cursor = 'default';
        }}
      >
        {/* Glow plane */}
        <mesh
          ref={glowRef}
          position={[0, 0, -0.08]}
          scale={[CARD_W + 0.5, CARD_H + 0.5, 1]}
        >
          <planeGeometry />
          <meshBasicMaterial
            color={accent}
            transparent
            opacity={0.08}
            toneMapped={false}
            depthWrite={false}
          />
        </mesh>

        {/* Card body — frosted glass look */}
        <RoundedBox
          args={[CARD_W, CARD_H, CARD_D]}
          radius={0.1}
          smoothness={4}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color={dark}
            metalness={0.15}
            roughness={0.5}
            clearcoat={0.6}
            clearcoatRoughness={0.3}
            envMapIntensity={0.8}
          />
        </RoundedBox>

        {/* Accent color fallback / border glow */}
        <mesh position={[0, 0.3, CARD_D / 2 + 0.001]}>
          <planeGeometry args={[CARD_W - 0.3, CARD_H - 0.85]} />
          <meshBasicMaterial color={accent} toneMapped={false} />
        </mesh>

        {/* Album art overlay */}
        <mesh ref={artRef} position={[0, 0.3, CARD_D / 2 + 0.003]}>
          <planeGeometry args={[CARD_W - 0.3, CARD_H - 0.85]} />
          <meshBasicMaterial color={accent} toneMapped={false} />
        </mesh>

        {/* Track title */}
        <Text
          position={[0, -1.05, CARD_D / 2 + 0.01]}
          fontSize={0.15}
          maxWidth={CARD_W - 0.4}
          textAlign="center"
          color="#ffffff"
          anchorY="top"
        >
          {track.title}
        </Text>

        {/* Artist */}
        <Text
          position={[0, -1.28, CARD_D / 2 + 0.01]}
          fontSize={0.1}
          maxWidth={CARD_W - 0.4}
          textAlign="center"
          color="rgba(255,255,255,0.45)"
          anchorY="top"
        >
          {track.artist}
        </Text>

        {/* Audio-reactive rings */}
        <PulseRing color={track.color} isActive={isCurrentlyPlaying} />
      </group>
    </group>
  );
}
