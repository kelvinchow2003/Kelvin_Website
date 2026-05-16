'use client';

import { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, DepthOfField, Vignette } from '@react-three/postprocessing';
import { AnimatePresence } from 'framer-motion';
import OceanScene from './scene/OceanScene';
import ProjectOverlay from './ui/ProjectOverlay';
import LoadingScreen from './ui/LoadingScreen';
import NavHint from './ui/NavHint';

export default function OceanPortfolio() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Brief grace period so Canvas mounts before fade
    const id = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(id);
  }, []);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#020b18]">
      {/* Top nav */}
      <header className="fixed top-0 left-0 right-0 z-20 flex items-center justify-between px-8 py-6 pointer-events-none">
        <div className="text-2xl font-bold text-cyan-400 tracking-tight pointer-events-auto select-none">
          K<span className="text-cyan-300/60">.</span>
        </div>
        <nav className="flex items-center gap-8 text-sm text-white/60 pointer-events-auto">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </nav>
      </header>

      {/* Footer identity */}
      <div className="fixed bottom-6 left-6 z-20 pointer-events-none">
        <div className="text-white/80 text-sm font-medium">Kelvin Chow</div>
        <div className="text-white/40 text-xs tracking-wider">Full-Stack Developer</div>
      </div>

      <NavHint />

      {/* 3D Canvas */}
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0, 6], fov: 60, near: 0.1, far: 100 }}
        className="absolute inset-0"
      >
        <Suspense fallback={null}>
          <OceanScene />
          <EffectComposer multisampling={0}>
            <Bloom
              intensity={0.9}
              luminanceThreshold={0.15}
              luminanceSmoothing={0.5}
              mipmapBlur
            />
            <DepthOfField
              focusDistance={0.015}
              focalLength={0.04}
              bokehScale={2.5}
              height={480}
            />
            <Vignette eskil={false} offset={0.2} darkness={0.8} />
          </EffectComposer>
        </Suspense>
      </Canvas>

      {/* Overlay UI */}
      <ProjectOverlay />

      {/* Loading screen */}
      <AnimatePresence>
        {!ready && <LoadingScreen />}
      </AnimatePresence>
    </main>
  );
}
