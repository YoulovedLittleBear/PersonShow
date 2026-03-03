import { motion, AnimatePresence } from 'motion/react';
import type React from 'react';
import { ANIMALS, EYES, HEADWEAR, NECKWEAR, type AvatarConfig } from '../types';
import { cn } from '../lib/utils';
import { Defs, HeadBase, Ears, Eyes, Headwear, Neckwear } from './AvatarParts';
import { OptionCard } from './OptionCard';
import { IconPaw, IconEyes, IconHat, IconScarf, IconShuffle } from './Icons';

interface ConfiguratorProps {
  config: AvatarConfig;
  setConfig: React.Dispatch<React.SetStateAction<AvatarConfig>>;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Configurator({ config, setConfig, activeTab, setActiveTab }: ConfiguratorProps) {
  
  const handleRandomize = () => {
    const randomAnimal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)].id;
    const randomEyes = EYES[Math.floor(Math.random() * EYES.length)].id;
    const randomHeadwear = HEADWEAR[Math.floor(Math.random() * HEADWEAR.length)].id;
    const randomNeckwear = NECKWEAR[Math.floor(Math.random() * NECKWEAR.length)].id;
    
    setConfig({
      ...config,
      animal: randomAnimal,
      eyes: randomEyes,
      headwear: randomHeadwear,
      neckwear: randomNeckwear,
    });
  };

  const tabs = [
    { id: 'animal', label: 'Animal', icon: IconPaw },
    { id: 'eyes', label: 'Eyes', icon: IconEyes },
    { id: 'headwear', label: 'Headwear', icon: IconHat },
    { id: 'neckwear', label: 'Neckwear', icon: IconScarf },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="h-full w-full max-w-sm mx-auto flex flex-col"
    >
      <div className="flex-1 overflow-hidden clay-card flex flex-col">
        
        {/* Tabs */}
        <div className="flex p-2 gap-2 overflow-x-auto no-scrollbar border-b border-sugar-charcoal/5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap",
                  isActive 
                    ? "bg-sugar-amber text-white shadow-md" 
                    : "text-sugar-charcoal/60 hover:bg-sugar-charcoal/5 hover:text-sugar-charcoal"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive ? "stroke-white" : "stroke-sugar-charcoal")} fillColor={isActive ? "rgba(255,255,255,0.2)" : undefined} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-3 gap-3"
            >
              {activeTab === 'animal' && ANIMALS.map((item) => (
                <OptionCard 
                  key={item.id} 
                  label={item.label} 
                  selected={config.animal === item.id}
                  onClick={() => setConfig({ ...config, animal: item.id })}
                >
                  <svg viewBox="0 0 300 300" className="w-full h-full">
                    <Defs />
                    <Ears animal={item.id} />
                    <HeadBase animal={item.id} />
                  </svg>
                </OptionCard>
              ))}
              
              {activeTab === 'eyes' && EYES.map((item) => (
                <OptionCard 
                  key={item.id} 
                  label={item.label} 
                  selected={config.eyes === item.id}
                  onClick={() => setConfig({ ...config, eyes: item.id })}
                >
                  <svg viewBox="0 0 300 300" className="w-full h-full">
                    <Defs />
                    <HeadBase animal={config.animal} />
                    <Eyes type={item.id} animal={config.animal} />
                  </svg>
                </OptionCard>
              ))}

              {activeTab === 'headwear' && HEADWEAR.map((item) => (
                <OptionCard 
                  key={item.id} 
                  label={item.label} 
                  selected={config.headwear === item.id}
                  onClick={() => setConfig({ ...config, headwear: item.id })}
                >
                   <svg viewBox="0 0 300 300" className="w-full h-full">
                    <Defs />
                    {item.id !== 'none' ? (
                      <g transform="translate(0, 50)">
                        <Headwear type={item.id} />
                      </g>
                    ) : (
                      <text x="150" y="150" textAnchor="middle" fill="#2D3436" fontSize="40" opacity="0.2">∅</text>
                    )}
                  </svg>
                </OptionCard>
              ))}

              {activeTab === 'neckwear' && NECKWEAR.map((item) => (
                <OptionCard 
                  key={item.id} 
                  label={item.label} 
                  selected={config.neckwear === item.id}
                  onClick={() => setConfig({ ...config, neckwear: item.id })}
                >
                  <svg viewBox="0 0 300 300" className="w-full h-full">
                    <Defs />
                    {item.id !== 'none' ? (
                      <g transform="translate(0, -50)">
                        <Neckwear type={item.id} />
                      </g>
                    ) : (
                      <text x="150" y="150" textAnchor="middle" fill="#2D3436" fontSize="40" opacity="0.2">∅</text>
                    )}
                  </svg>
                </OptionCard>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer / Randomize */}
        <div className="p-4 border-t border-sugar-charcoal/5 bg-white/30">
          <button 
            onClick={handleRandomize}
            className="w-full flex items-center justify-center gap-2 rounded-xl clay-btn-primary py-3 text-lg font-bold"
          >
            <IconShuffle className="w-6 h-6 stroke-white" fillColor="rgba(255,255,255,0.2)" />
            Randomize
          </button>
        </div>
      </div>
    </motion.div>
  );
}
