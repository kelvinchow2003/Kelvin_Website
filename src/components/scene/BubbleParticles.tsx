import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const BUBBLE_COUNT = 60;

export default function BubbleParticles() {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const bubbleData = useMemo(() => {
    return Array.from({ length: BUBBLE_COUNT }, () => ({
      x: (Math.random() - 0.5) * 16,
      y: Math.random() * 7 - 3,
      z: (Math.random() - 0.5) * 16,
      speed: 0.005 + Math.random() * 0.015,
      scale: 0.03 + Math.random() * 0.05,
      phase: Math.random() * Math.PI * 2,
    }));
  }, []);

  const positions = useRef(bubbleData.map((b) => ({ ...b })));
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const time = clock.getElapsedTime();

    positions.current.forEach((bubble, i) => {
      bubble.y += bubble.speed;
      if (bubble.y > 4) {
        bubble.y = -3;
        bubble.x = (Math.random() - 0.5) * 16;
        bubble.z = (Math.random() - 0.5) * 16;
      }

      // Slight horizontal drift
      const drift = Math.sin(time * 0.5 + bubble.phase) * 0.003;
      bubble.x += drift;

      dummy.position.set(bubble.x, bubble.y, bubble.z);
      dummy.scale.setScalar(bubble.scale);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, BUBBLE_COUNT]} castShadow={false}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshPhysicalMaterial
        color="#a0e8f0"
        transparent
        opacity={0.35}
        roughness={0.0}
        metalness={0.1}
        transmission={0.6}
        thickness={0.2}
      />
    </instancedMesh>
  );
}
