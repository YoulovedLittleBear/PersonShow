import { motion, AnimatePresence } from 'motion/react';
import { type AvatarConfig } from '../types';
import { Defs, Ears, HeadBase, Eyes, Snout, Headwear, Neckwear } from './AvatarParts';

interface AvatarSvgProps {
  config: AvatarConfig;
  mousePos?: { x: number; y: number };
  className?: string;
}

export function AvatarSvg({ config, mousePos = { x: 0, y: 0 }, className }: AvatarSvgProps) {
  return (
    <motion.div
      key={config.animal} // Trigger jelly effect on animal change
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
      className={className}
    >
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 300 300" 
        style={{ overflow: 'visible' }}
      >
        <Defs />
        
        {/* Layered Assembly */}
        <Ears animal={config.animal} />
        <HeadBase animal={config.animal} />
        
        {/* Facial Features Group */}
        <g transform={`translate(${mousePos.x * 0.5}, ${mousePos.y * 0.5})`}>
          <Snout animal={config.animal} />
          <Eyes type={config.eyes} animal={config.animal} />
        </g>

        {/* Accessories */}
        <AnimatePresence mode="wait">
          {config.headwear !== 'none' && (
            <motion.g
              key={`headwear-${config.headwear}`}
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <Headwear type={config.headwear} />
            </motion.g>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {config.neckwear !== 'none' && (
            <motion.g
              key={`neckwear-${config.neckwear}`}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <Neckwear type={config.neckwear} />
            </motion.g>
          )}
        </AnimatePresence>
        
      </svg>
    </motion.div>
  );
}
