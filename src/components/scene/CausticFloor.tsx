import { useRef, useMemo } from 'react';
import { useFrame, extend } from '@react-three/fiber';
import { shaderMaterial } from '@react-three/drei';
import * as THREE from 'three';

const CausticMaterial = shaderMaterial(
  { uTime: 0 },
  // vertex shader
  `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
  `,
  // fragment shader
  `
  uniform float uTime;
  varying vec2 vUv;

  float caustic(vec2 uv, float time) {
    vec2 p = uv * 6.0;
    float c = 0.0;
    c += sin(p.x * 1.3 + time * 0.7) * sin(p.y * 1.7 + time * 0.5);
    c += sin(p.x * 2.1 - time * 0.4 + p.y * 1.2) * 0.5;
    c += sin(length(p - vec2(3.0, 3.0)) * 2.0 - time * 1.2) * 0.3;
    return clamp(c * 0.5 + 0.5, 0.0, 1.0);
  }

  void main() {
    float c = caustic(vUv, uTime);
    vec3 baseColor = vec3(0.04, 0.09, 0.15);
    vec3 causticColor = vec3(0.0, 0.85, 1.0);
    vec3 color = mix(baseColor, causticColor, c * 0.35);
    gl_FragColor = vec4(color, 1.0);
  }
  `
);

extend({ CausticMaterial });

declare global {
  namespace JSX {
    interface IntrinsicElements {
      causticMaterial: React.RefAttributes<THREE.ShaderMaterial> & {
        uTime?: number;
        attach?: string;
      };
    }
  }
}

export default function CausticFloor() {
  const materialRef = useRef<THREE.ShaderMaterial & { uTime: number }>(null);

  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uTime = clock.getElapsedTime();
    }
  });

  return (
    <group>
      {/* Main caustic floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.5, 0]} receiveShadow>
        <planeGeometry args={[40, 40, 1, 1]} />
        <causticMaterial ref={materialRef} />
      </mesh>
      {/* Detail layer above */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.2, 0]} receiveShadow>
        <planeGeometry args={[20, 20, 1, 1]} />
        <meshStandardMaterial
          color="#0d2137"
          transparent
          opacity={0.4}
          roughness={0.8}
        />
      </mesh>
    </group>
  );
}
