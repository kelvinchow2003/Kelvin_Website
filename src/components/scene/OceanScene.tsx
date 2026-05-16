import { Stars, Environment } from '@react-three/drei';
import CausticFloor from './CausticFloor';
import BubbleParticles from './BubbleParticles';
import ProjectNode from './ProjectNode';
import CameraRig from './CameraRig';
import { projects } from '@/data/projects';

export default function OceanScene() {
  return (
    <>
      <color attach="background" args={['#020b18']} />
      <fog attach="fog" args={['#020b18', 8, 25]} />

      {/* Ambient deep-sea base light */}
      <ambientLight intensity={0.18} color="#1a4a6b" />

      {/* Sunlight piercing from above */}
      <directionalLight
        position={[4, 10, 2]}
        intensity={0.45}
        color="#60a5fa"
        castShadow
      />

      {/* Cyan spotlight - "light shaft" from the surface */}
      <spotLight
        position={[6, 8, 3]}
        angle={0.45}
        penumbra={0.85}
        intensity={2.2}
        distance={22}
        color="#00d4ff"
        castShadow
      />

      {/* Cool fill from below */}
      <pointLight position={[0, -2, 2]} intensity={0.4} color="#1e3a8a" distance={12} />

      <Environment preset="night" />

      <CausticFloor />
      <BubbleParticles />

      {/* Background stars to suggest particulates / distance */}
      <Stars
        radius={28}
        depth={12}
        count={350}
        factor={2.2}
        fade
        speed={0.3}
      />

      {projects.map((project, i) => (
        <ProjectNode
          key={project.id}
          project={project}
          phaseOffset={i * 1.4}
        />
      ))}

      <CameraRig />
    </>
  );
}
