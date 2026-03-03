import { Check } from 'lucide-react';
import { cn } from '../lib/utils';
import type React from 'react';

interface OptionCardProps {
  label: string;
  selected: boolean;
  onClick: () => void;
  children?: React.ReactNode;
}

export const OptionCard: React.FC<OptionCardProps> = ({ label, selected, onClick, children }) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "aspect-square rounded-2xl flex flex-col items-center justify-center gap-2 transition-all border-2 relative overflow-hidden group p-2",
        selected 
          ? "bg-white border-sugar-amber shadow-md" 
          : "bg-white/50 border-transparent hover:bg-white hover:border-sugar-amber/30"
      )}
    >
      {selected && (
        <div className="absolute top-1 right-1 text-white bg-sugar-mint rounded-full p-0.5 z-10 shadow-sm">
          <Check className="h-2 w-2" />
        </div>
      )}
      
      <div className="flex-1 w-full flex items-center justify-center overflow-hidden">
        {children}
      </div>
      
      <span className={cn(
        "text-[10px] font-medium uppercase tracking-wide truncate w-full",
        selected ? "text-sugar-amber" : "text-sugar-charcoal/70"
      )}>{label}</span>
    </button>
  );
}
