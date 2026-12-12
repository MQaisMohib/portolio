import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface CameraRigProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

interface Keyframe {
  at: number;
  pos: [number, number, number];
  lookAt: [number, number, number];
}

// Camera choreography across the 5 portfolio chapters
const KEYFRAMES: Keyframe[] = [
  { at: 0.0, pos: [0, 0, 8], lookAt: [0, 0, 0] },
  { at: 0.22, pos: [-2.5, -1.5, 4.5], lookAt: [0.5, -1.5, -2] },
  { at: 0.46, pos: [0, 1.8, 7.5], lookAt: [0, 0, 0] },
  { at: 0.70, pos: [1.5, -3.0, 9.0], lookAt: [0, -3.0, 0] },
  { at: 1.0, pos: [0, -6.0, 6.5], lookAt: [0, -6.0, -1] },
];

const targetPos = new THREE.Vector3();
const targetLook = new THREE.Vector3();
const currentLook = new THREE.Vector3(0, 0, 0);

/**
 * Interpolates camera position and lookAt target along normalized scroll progress
 * with damped pointer parallax.
 */
export function CameraRig({ scrollProgressRef, reducedMotion }: CameraRigProps) {
  const { camera, pointer } = useThree();
  const initialized = useRef(false);

  useFrame((_, delta) => {
    const t = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);

    // Find surrounding keyframes
    let start = KEYFRAMES[0];
    let end = KEYFRAMES[KEYFRAMES.length - 1];
    for (let i = 0; i < KEYFRAMES.length - 1; i++) {
      if (t >= KEYFRAMES[i].at && t <= KEYFRAMES[i + 1].at) {
        start = KEYFRAMES[i];
        end = KEYFRAMES[i + 1];
        break;
      }
    }

    const span = Math.max(0.0001, end.at - start.at);
    const localT = THREE.MathUtils.smoothstep((t - start.at) / span, 0, 1);

    targetPos.set(
      THREE.MathUtils.lerp(start.pos[0], end.pos[0], localT),
      THREE.MathUtils.lerp(start.pos[1], end.pos[1], localT),
      THREE.MathUtils.lerp(start.pos[2], end.pos[2], localT),
    );

    targetLook.set(
      THREE.MathUtils.lerp(start.lookAt[0], end.lookAt[0], localT),
      THREE.MathUtils.lerp(start.lookAt[1], end.lookAt[1], localT),
      THREE.MathUtils.lerp(start.lookAt[2], end.lookAt[2], localT),
    );

    if (!reducedMotion) {
      targetPos.x += pointer.x * 0.45;
      targetPos.y += pointer.y * 0.25;
    }

    if (!initialized.current || reducedMotion) {
      camera.position.copy(targetPos);
      currentLook.copy(targetLook);
      camera.lookAt(currentLook);
      initialized.current = true;
      return;
    }

    const damp = 1 - Math.exp(-5 * delta);
    camera.position.lerp(targetPos, damp);
    currentLook.lerp(targetLook, damp);
    camera.lookAt(currentLook);
  });

  return null;
}
