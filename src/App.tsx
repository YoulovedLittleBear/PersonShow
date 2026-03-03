/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ProfileCard } from './components/ProfileCard';
import { Configurator } from './components/Configurator';
import { AvatarPreview } from './components/AvatarPreview';
import { type AvatarConfig } from './types';

export default function App() {
  const [config, setConfig] = useState<AvatarConfig>({
    animal: 'panda',
    eyes: 'normal',
    headwear: 'none',
    neckwear: 'none',
    backgroundColor: 'bg-sugar-cream'
  });

  const [activeTab, setActiveTab] = useState('animal');

  return (
    <div className="min-h-screen w-full bg-sugar-cream text-sugar-charcoal overflow-hidden relative font-sans selection:bg-sugar-amber/30">
      {/* Ambient Background Effects */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-sugar-amber/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-sugar-mint/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-sugar-lavender/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Main Grid Layout */}
      <main className="relative z-10 container mx-auto h-screen p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Profile */}
        <div className="lg:col-span-3 h-full flex flex-col justify-center">
          <ProfileCard config={config} />
        </div>

        {/* Center Column: Avatar Stage */}
        <div className="lg:col-span-6 h-full flex items-center justify-center relative">
          <AvatarPreview config={config} />
        </div>

        {/* Right Column: Configurator */}
        <div className="lg:col-span-3 h-full flex flex-col justify-center">
          <Configurator 
            config={config} 
            setConfig={setConfig} 
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        </div>

      </main>
    </div>
  );
}
