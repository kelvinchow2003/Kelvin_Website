'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useOceanStore } from '@/hooks/useOceanStore';

export default function ProjectOverlay() {
  const selectedProject = useOceanStore((s) => s.selectedProject);
  const setSelectedProject = useOceanStore((s) => s.setSelectedProject);

  const close = () => setSelectedProject(null);

  return (
    <AnimatePresence>
      {selectedProject && (
        <motion.div
          className="fixed inset-0 z-30 flex items-center justify-center p-6 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Backdrop - subtle, lets the 3D scene breathe through */}
          <motion.div
            className="absolute inset-0 bg-black/30 pointer-events-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />

          {/* Glassmorphic card */}
          <motion.div
            className="relative max-w-lg w-full pointer-events-auto"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
          >
            <div
              className="relative rounded-2xl backdrop-blur-xl bg-white/[0.06] border border-white/15 shadow-2xl p-8 overflow-hidden"
              style={{
                boxShadow: `0 0 60px ${selectedProject.color}33, inset 0 1px 0 rgba(255,255,255,0.1)`,
              }}
            >
              {/* Color accent ribbon */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{
                  background: `linear-gradient(90deg, transparent, ${selectedProject.color}, transparent)`,
                }}
              />

              {/* Close button */}
              <button
                onClick={close}
                aria-label="Close"
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white/70 hover:text-white transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 1 L13 13 M13 1 L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>

              <div
                className="text-xs uppercase tracking-[0.3em] mb-3 font-medium"
                style={{ color: selectedProject.color }}
              >
                Project
              </div>

              <h2 className="text-3xl font-bold text-white mb-4">
                {selectedProject.title}
              </h2>

              <p className="text-white/70 leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-white/80"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <motion.a
                href={selectedProject.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white border transition-colors"
                style={{
                  borderColor: `${selectedProject.color}55`,
                  background: `${selectedProject.color}1a`,
                }}
              >
                View Project
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7 L11 7 M7 3 L11 7 L7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
