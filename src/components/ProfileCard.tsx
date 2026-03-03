import { motion } from 'motion/react';
import { Heart, Share2 } from 'lucide-react';
import { type AvatarConfig } from '../types';
import { AvatarSvg } from './AvatarSvg';

interface ProfileCardProps {
  config: AvatarConfig;
}

export function ProfileCard({ config }: ProfileCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="h-full w-full max-w-sm mx-auto"
    >
      <div className="relative h-full overflow-hidden clay-card p-6 flex flex-col">
        {/* Header / Cover */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-sugar-lavender/30 to-sugar-mint/30" />
        
        {/* Avatar Placeholder / User Image */}
        <div className="relative mt-12 mb-4 flex justify-center">
          <div className="h-24 w-24 rounded-full border-4 border-white bg-white/50 shadow-lg flex items-center justify-center overflow-hidden backdrop-blur-sm">
            <AvatarSvg config={config} className="w-full h-full transform scale-125 translate-y-2" />
          </div>
        </div>

        {/* User Info */}
        <div className="text-center relative z-10">
          <h2 className="text-2xl font-bold text-sugar-charcoal tracking-tight">PandaLover</h2>
          <p className="text-sugar-charcoal/60 text-sm font-medium mt-1">@clay_master_99</p>
          <p className="text-sugar-charcoal/80 mt-4 text-sm leading-relaxed px-4">
            Digital artist & avatar enthusiast. Creating soft, squishy worlds one SVG at a time. 🎨✨
          </p>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-3 gap-2 relative z-10">
          <div className="flex flex-col items-center rounded-2xl bg-white/50 p-3 border border-white/60 shadow-sm">
            <span className="text-lg font-bold text-sugar-charcoal">1.2k</span>
            <span className="text-[10px] uppercase tracking-wider text-sugar-charcoal/50">Followers</span>
          </div>
          <div className="flex flex-col items-center rounded-2xl bg-white/50 p-3 border border-white/60 shadow-sm">
            <span className="text-lg font-bold text-sugar-charcoal">85</span>
            <span className="text-[10px] uppercase tracking-wider text-sugar-charcoal/50">Creations</span>
          </div>
          <div className="flex flex-col items-center rounded-2xl bg-white/50 p-3 border border-white/60 shadow-sm">
            <span className="text-lg font-bold text-sugar-charcoal">4.9</span>
            <span className="text-[10px] uppercase tracking-wider text-sugar-charcoal/50">Rating</span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto pt-6 flex gap-3 relative z-10">
          <button className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-semibold text-sugar-charcoal hover:bg-sugar-cream transition-colors border border-sugar-charcoal/10 shadow-sm">
            <Heart className="h-4 w-4 text-sugar-amber" /> Like
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 rounded-xl clay-btn-primary py-3 text-sm font-semibold shadow-lg">
            <Share2 className="h-4 w-4" /> Share
          </button>
        </div>
      </div>
    </motion.div>
  );
}
