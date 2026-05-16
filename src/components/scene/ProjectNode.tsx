import { useRef, useState } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { useSpring, animated } from '@react-spring/three';
import * as THREE from 'three';
import { Project } from '@/data/projects';
import { useOceanStore } from '@/hooks/useOceanStore';

interface ProjectNodeProps {
  project: Project;
  phaseOffset: number;
}

const AnimatedMesh = animated('mesh');
const AnimatedPointLight = animated('pointLight');

export default function ProjectNode({ project, phaseOffset }: ProjectNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const cursorOffset = useRef(new THREE.Vector3());

  const setSelectedProject = useOceanStore((s) => s.setSelectedProject);
  const setHoveredId = useOceanStore((s) => s.setHoveredId);
  const selectedProject = useOceanStore((s) => s.selectedProject);

  const isSelected = selectedProject?.id === project.id;

  const { scale, emissiveIntensity, lightIntensity } = useSpring({
    scale: hovered ? 1.2 : 1,
    emissiveIntensity: hovered ? 1.8 : 0.5,
    lightIntensity: hovered ? 3.5 : 1.2,
    config: { mass: 1, tension: 180, friction: 22 },
  });

  useFrame(({ clock, pointer, camera }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();

    // Gentle bob
    const bob = Math.sin(t * 0.8 + phaseOffset) * 0.18;
    const sway = Math.cos(t * 0.5 + phaseOffset) * 0.08;

    // Cursor "push away" effect - approximate cursor world position
    const cursorVec = new THREE.Vector3(pointer.x, pointer.y, 0.5).unproject(camera);
    const nodeWorld = new THREE.Vector3(...project.position);
    const dist = cursorVec.distanceTo(nodeWorld);

    let pushX = 0;
    let pushY = 0;
    if (dist < 2.5) {
      const dir = nodeWorld.clone().sub(cursorVec).normalize();
      const strength = (1 - dist / 2.5) * 0.35;
      pushX = dir.x * strength;
      pushY = dir.y * strength;
    }

    // Smooth toward target offset
    cursorOffset.current.lerp(new THREE.Vector3(pushX, pushY, 0), 0.08);

    groupRef.current.position.set(
      project.position[0] + sway + cursorOffset.current.x,
      project.position[1] + bob + cursorOffset.current.y,
      project.position[2],
    );

    // Slow rotation
    groupRef.current.rotation.y = t * 0.2 + phaseOffset;
    groupRef.current.rotation.x = Math.sin(t * 0.3 + phaseOffset) * 0.2;
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    setHoveredId(project.id);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(false);
    setHoveredId(null);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setSelectedProject(project);
  };

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <group ref={groupRef}>
        <AnimatedMesh
          scale={scale}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
          castShadow
        >
          <icosahedronGeometry args={[0.6, 4]} />
          <animated.meshPhysicalMaterial
            color={project.color}
            emissive={project.color}
            emissiveIntensity={emissiveIntensity}
            roughness={0.1}
            metalness={0.2}
            transmission={0.3}
            thickness={0.5}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </AnimatedMesh>

        {/* Outer glow shell */}
        <mesh scale={isSelected ? 1.6 : 1.4}>
          <icosahedronGeometry args={[0.6, 3]} />
          <meshBasicMaterial
            color={project.color}
            transparent
            opacity={0.08}
            depthWrite={false}
          />
        </mesh>

        <AnimatedPointLight
          color={project.color}
          intensity={lightIntensity}
          distance={5}
          decay={2}
        />
      </group>
    </Float>
  );
}
