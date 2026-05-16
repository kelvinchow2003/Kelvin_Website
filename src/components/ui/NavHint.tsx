'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useOceanStore } from '@/hooks/useOceanStore';

export default function NavHint() {
  const [show, setShow] = useState(true);
  const selectedProject = useOceanStore((s) => s.selectedProject);

  useEffect(() => {
    const id = setTimeout(() => setShow(false), 6000);
    return () => clearTimeout(id);
  }, []);

  const visible = show && !selectedProject;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.5 }}
          className="fixed bottom-6 right-6 z-20 pointer-events-none"
        >
          <div className="flex items-center gap-2 text-white/50 text-xs tracking-wider">
            <motion.span
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-cyan-400"
            />
            Click the glowing orbs to explore
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
