import { motion } from 'motion/react';

// --- SVG PARTS ---

export const Defs = () => (
  <defs>
    {/* Soft Clay Lighting - Updated with warm shadow */}
    <filter id="clay-shadow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="blur" />
      <feOffset in="blur" dx="4" dy="8" result="offsetBlur" />
      {/* Warm shadow color #8D5524 (Bear color) at low opacity for a generic warm shadow */}
      <feFlood floodColor="#8D5524" floodOpacity="0.3" result="offsetColor" />
      <feComposite in="offsetColor" in2="offsetBlur" operator="in" result="offsetShadow" />
      <feMerge>
        <feMergeNode in="offsetShadow" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter id="inner-glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="10" result="blur" />
      <feComposite in="blur" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowDiff" />
      <feFlood floodColor="#ffffff" floodOpacity="0.5" />
      <feComposite in2="shadowDiff" operator="in" />
      <feComposite in2="SourceGraphic" operator="over" />
    </filter>

    {/* Gradients */}
    <radialGradient id="grad-panda" cx="30%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="100%" stopColor="#e0e0e0" />
    </radialGradient>
    
    <radialGradient id="grad-fox" cx="30%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#FFB380" />
      <stop offset="100%" stopColor="#D96D2B" />
    </radialGradient>
    
    <radialGradient id="grad-cat" cx="30%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#D1D5DB" />
      <stop offset="100%" stopColor="#6B7280" />
    </radialGradient>
    
    <radialGradient id="grad-bear" cx="30%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#BCAAA4" />
      <stop offset="100%" stopColor="#5D4037" />
    </radialGradient>

    <radialGradient id="eye-shine" cx="30%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
    </radialGradient>
  </defs>
);

export const Ears = ({ animal }: { animal: string }) => {
  if (animal === 'panda' || animal === 'bear') {
    return (
      <g>
        <circle cx="60" cy="70" r="25" fill={animal === 'panda' ? '#333' : '#3E2723'} filter="url(#clay-shadow)" />
        <circle cx="240" cy="70" r="25" fill={animal === 'panda' ? '#333' : '#3E2723'} filter="url(#clay-shadow)" />
        {/* Inner ear detail */}
        <circle cx="60" cy="70" r="12" fill="rgba(255,255,255,0.1)" />
        <circle cx="240" cy="70" r="12" fill="rgba(255,255,255,0.1)" />
      </g>
    );
  }
  if (animal === 'fox' || animal === 'cat') {
    return (
      <g>
        <path d="M40 100 L60 30 L110 80 Z" fill={animal === 'fox' ? '#D96D2B' : '#4B5563'} filter="url(#clay-shadow)" strokeLinejoin="round" strokeWidth="10" stroke={animal === 'fox' ? '#D96D2B' : '#4B5563'} />
        <path d="M260 100 L240 30 L190 80 Z" fill={animal === 'fox' ? '#D96D2B' : '#4B5563'} filter="url(#clay-shadow)" strokeLinejoin="round" strokeWidth="10" stroke={animal === 'fox' ? '#D96D2B' : '#4B5563'} />
        {/* Inner ear */}
        <path d="M50 90 L60 45 L90 80 Z" fill="#FFE0B2" opacity="0.6" />
        <path d="M250 90 L240 45 L210 80 Z" fill="#FFE0B2" opacity="0.6" />
      </g>
    );
  }
  return null;
};

export const HeadBase = ({ animal }: { animal: string }) => {
  const getFill = () => {
    switch(animal) {
      case 'fox': return 'url(#grad-fox)';
      case 'cat': return 'url(#grad-cat)';
      case 'bear': return 'url(#grad-bear)';
      default: return 'url(#grad-panda)';
    }
  };

  return (
    <circle 
      cx="150" 
      cy="150" 
      r="100" 
      fill={getFill()} 
      filter="url(#clay-shadow)"
    />
  );
};

export const Eyes = ({ type, animal }: { type: string, animal: string }) => {
  // Panda eye patches
  const patches = animal === 'panda' ? (
    <g>
      <ellipse cx="110" cy="140" rx="25" ry="30" fill="#333" transform="rotate(-15 110 140)" filter="url(#clay-shadow)" />
      <ellipse cx="190" cy="140" rx="25" ry="30" fill="#333" transform="rotate(15 190 140)" filter="url(#clay-shadow)" />
    </g>
  ) : null;

  const eyeColor = '#111';

  let eyeContent;
  switch (type) {
    case 'happy':
      eyeContent = (
        <g stroke={eyeColor} strokeWidth="6" strokeLinecap="round" fill="none">
          <path d="M95 145 Q110 130 125 145" />
          <path d="M175 145 Q190 130 205 145" />
        </g>
      );
      break;
    case 'wink':
      eyeContent = (
        <g>
          <circle cx="110" cy="145" r="8" fill={eyeColor} />
          <circle cx="113" cy="142" r="3" fill="white" opacity="0.8" />
          <path d="M175 145 Q190 155 205 145" stroke={eyeColor} strokeWidth="6" strokeLinecap="round" fill="none" />
        </g>
      );
      break;
    case 'glasses':
      eyeContent = (
        <g>
          <circle cx="110" cy="145" r="8" fill={eyeColor} />
          <circle cx="190" cy="145" r="8" fill={eyeColor} />
          {/* Glasses Frame */}
          <g stroke="#333" strokeWidth="4" fill="rgba(0,0,0,0.2)">
            <circle cx="110" cy="145" r="25" />
            <circle cx="190" cy="145" r="25" />
            <line x1="135" y1="145" x2="165" y2="145" />
          </g>
        </g>
      );
      break;
    case 'normal':
    default:
      eyeContent = (
        <g>
          <circle cx="110" cy="145" r="10" fill={eyeColor} />
          <circle cx="114" cy="141" r="4" fill="white" opacity="0.8" />
          <circle cx="190" cy="145" r="10" fill={eyeColor} />
          <circle cx="194" cy="141" r="4" fill="white" opacity="0.8" />
        </g>
      );
      break;
  }

  return (
    <g>
      {patches}
      {eyeContent}
    </g>
  );
};

export const Snout = ({ animal }: { animal: string }) => {
  const noseColor = animal === 'fox' ? '#3E2723' : '#333';
  
  return (
    <g>
      {/* Muzzle area for non-pandas often lighter */}
      {animal === 'fox' && <ellipse cx="150" cy="175" rx="25" ry="20" fill="#FFE0B2" opacity="0.8" />}
      {animal === 'bear' && <ellipse cx="150" cy="175" rx="30" ry="22" fill="#D7CCC8" opacity="0.8" />}
      
      {/* Nose */}
      <ellipse cx="150" cy="170" rx="12" ry="8" fill={noseColor} />
      <circle cx="153" cy="168" r="3" fill="white" opacity="0.3" />
      
      {/* Mouth */}
      <path d="M150 178 L150 185" stroke={noseColor} strokeWidth="3" strokeLinecap="round" />
      <path d="M150 185 Q140 195 130 185" stroke={noseColor} strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M150 185 Q160 195 170 185" stroke={noseColor} strokeWidth="3" strokeLinecap="round" fill="none" />
    </g>
  );
};

export const Headwear = ({ type }: { type: string }) => {
  switch (type) {
    case 'beanie':
      return (
        <g transform="translate(0, -10)">
          <path d="M80 100 Q150 40 220 100 L220 110 Q150 130 80 110 Z" fill="#F44336" filter="url(#clay-shadow)" />
          <circle cx="150" cy="60" r="15" fill="#D32F2F" filter="url(#clay-shadow)" />
          <path d="M80 100 Q150 120 220 100" stroke="#B71C1C" strokeWidth="2" fill="none" opacity="0.3" />
        </g>
      );
    case 'crown':
      return (
        <g transform="translate(0, -30)">
          <path d="M90 100 L90 60 L110 80 L150 40 L190 80 L210 60 L210 100 Q150 110 90 100 Z" fill="#FFD700" filter="url(#clay-shadow)" stroke="#FFA000" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="90" cy="60" r="5" fill="#F44336" />
          <circle cx="150" cy="40" r="5" fill="#2196F3" />
          <circle cx="210" cy="60" r="5" fill="#F44336" />
        </g>
      );
    case 'headphones':
      return (
        <g>
          <path d="M60 150 Q60 50 150 50 Q240 50 240 150" stroke="#333" strokeWidth="15" fill="none" strokeLinecap="round" />
          <rect x="40" y="130" width="40" height="60" rx="10" fill="#F44336" filter="url(#clay-shadow)" />
          <rect x="220" y="130" width="40" height="60" rx="10" fill="#F44336" filter="url(#clay-shadow)" />
        </g>
      );
    default:
      return null;
  }
};

export const Neckwear = ({ type }: { type: string }) => {
  switch (type) {
    case 'scarf':
      return (
        <g transform="translate(0, 20)">
          <path d="M90 200 Q150 240 210 200" stroke="#3F51B5" strokeWidth="30" strokeLinecap="round" filter="url(#clay-shadow)" />
          <path d="M180 210 L190 260 L210 260 L200 210" fill="#303F9F" />
        </g>
      );
    case 'bowtie':
      return (
        <g transform="translate(150, 230)">
          <path d="M0 0 L-30 -15 L-30 15 Z" fill="#E91E63" filter="url(#clay-shadow)" />
          <path d="M0 0 L30 -15 L30 15 Z" fill="#E91E63" filter="url(#clay-shadow)" />
          <circle cx="0" cy="0" r="8" fill="#C2185B" />
        </g>
      );
    case 'chain':
      return (
        <path d="M100 220 Q150 260 200 220" stroke="#FFD700" strokeWidth="8" strokeLinecap="round" fill="none" filter="url(#clay-shadow)" strokeDasharray="1 5" />
      );
    default:
      return null;
  }
};
