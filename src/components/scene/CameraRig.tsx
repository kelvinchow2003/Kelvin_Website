import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useOceanStore } from '@/hooks/useOceanStore';

const BASE_POSITION = new THREE.Vector3(0, 0, 6);
const TMP_TARGET = new THREE.Vector3();
const TMP_LOOK = new THREE.Vector3();

export default function CameraRig() {
  const { camera } = useThree();
  const selectedProject = useOceanStore((s) => s.selectedProject);
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Gentle "treading water" sway on base position
    const swayX = Math.sin(t * 0.3) * 0.18;
    const swayY = Math.sin(t * 0.22) * 0.12;
    const swayZ = Math.cos(t * 0.18) * 0.08;

    let targetX: number;
    let targetY: number;
    let targetZ: number;
    let lookX = 0;
    let lookY = 0;
    let lookZ = 0;

    if (selectedProject) {
      const [px, py, pz] = selectedProject.position;
      targetX = px + swayX * 0.4;
      targetY = py + swayY * 0.4;
      targetZ = pz + 2.6 + swayZ * 0.3;
      lookX = px;
      lookY = py;
      lookZ = pz;
    } else {
      targetX = BASE_POSITION.x + swayX;
      targetY = BASE_POSITION.y + swayY;
      targetZ = BASE_POSITION.z + swayZ;
    }

    TMP_TARGET.set(targetX, targetY, targetZ);
    camera.position.lerp(TMP_TARGET, 0.04);

    TMP_LOOK.set(lookX, lookY, lookZ);
    currentLook.current.lerp(TMP_LOOK, 0.05);
    camera.lookAt(currentLook.current);

    // Subtle underwater roll
    camera.rotation.z = Math.sin(t * 0.25) * 0.02;
  });

  return null;
}
