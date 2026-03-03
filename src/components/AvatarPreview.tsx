import { motion } from 'motion/react';
import { useRef, useState } from 'react';
import type React from 'react';
import { type AvatarConfig } from '../types';
import { AvatarSvg } from './AvatarSvg';

interface AvatarPreviewProps {
  config: AvatarConfig;
}

export function AvatarPreview({ config }: AvatarPreviewProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 20; // Dampening factor
    const y = (e.clientY - rect.top - rect.height / 2) / 20;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <div 
      className="relative h-full w-full flex items-center justify-center perspective-1000"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Glowing Podium */}
      <div className="absolute bottom-20 w-64 h-24 bg-sugar-amber/20 rounded-[100%] blur-xl animate-pulse" />
      <div className="absolute bottom-24 w-48 h-12 bg-white/40 rounded-[100%] blur-md" />

      {/* Floating Container with Parallax */}
      <motion.div
        animate={{ 
          rotateX: -mousePos.y, 
          rotateY: mousePos.x,
          y: [0, -10, 0] // Floating animation
        }}
        transition={{ 
          rotateX: { type: "spring", stiffness: 100, damping: 20 },
          rotateY: { type: "spring", stiffness: 100, damping: 20 },
          y: { repeat: Infinity, duration: 4, ease: "easeInOut" }
        }}
        className="relative z-10 w-[300px] h-[300px]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <AvatarSvg config={config} mousePos={mousePos} className="drop-shadow-2xl" />
      </motion.div>
    </div>
  );
}
