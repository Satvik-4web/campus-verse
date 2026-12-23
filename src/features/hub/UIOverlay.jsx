import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValueEvent } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useKioskBridge } from '../../shared/hooks/useKioskBridge';
import VRLaunchOverlay from '../vr-games/components/VRLaunchOverlay';
import DestinationHub from './components/DestinationHub';
import AboutDrawer from './components/AboutDrawer';
import ExploreDrawer from './components/ExploreDrawer';
import VrGamesGrid from '../vr-games/components/VrGamesGrid';
import { CampusVerseMark } from '../../components/BrandMarks';

const EASE = [0.16, 1, 0.3, 1];

export const UIOverlay = ({ menuState, activeView, setActiveView, smoothScroll, triggerTransition }) => {
  const { isVRLoading, vrError, launchCampusTours, launchVRGame } = useKioskBridge();
  const navigate = useNavigate();

  const [hubReady, setHubReady] = useState(false);
  useMotionValueEvent(smoothScroll, 'change', (v) => {
    const next = v > 0.76;
    if (next !== hubReady) setHubReady(next);
  });

  const onHubSelect = (id) => {
    if (id === 'elc') navigate('/dashboard');
    else if (id === 'campus') setActiveView('about');
    else if (id === 'vr') setActiveView('vrgames');
  };

  return (
    <>
      <VRLaunchOverlay isVisible={isVRLoading} vrError={vrError} />
      <div 
        className={`absolute inset-0 z-20 flex flex-col font-sans tracking-wide select-none [-webkit-tap-highlight-color:transparent] ${
          activeView === 'about' 
            ? 'pointer-events-auto overflow-y-auto p-6 sm:p-10 scroll-smooth touch-pan-y [&::-webkit-scrollbar]:hidden' 
            : 'pointer-events-none justify-between p-6 sm:p-10'
        }`}
        style={{ scrollbarWidth: 'none' }}
      >
        {/* Header / Logos */}
        <header className="flex justify-between items-start pointer-events-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: EASE }}
            className="flex flex-col gap-1 group cursor-pointer"
            onClick={() => setActiveView('home')}
          >
            <div className="flex items-center transition-transform duration-300 ease-out group-hover:scale-105 group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
              <img
                src="/thapar-logo-transparent.png"
                alt="Thapar Institute Logo"
                className="h-12 w-auto object-contain pointer-events-auto sm:h-16"
              />
            </div>
          </motion.div>

          <motion.button
            type="button"
            onClick={() => setActiveView('home')}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.1, ease: EASE }}
            className="group flex items-center gap-3.5 cursor-pointer bg-transparent border-0 outline-none"
          >
            <div className="flex flex-col items-end text-right">
              <span className="text-sm sm:text-[15px] font-semibold tracking-[0.26em] text-white leading-none transition-colors group-hover:text-sky-100">
                CAMPUS<span className="font-black text-[#38bdf8]">VERSE</span>
              </span>
              <span className="mt-1.5 text-[8px] font-medium text-sky-300/80 tracking-[0.24em] uppercase leading-none">
                Explore · Experience · Discover
              </span>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sky-400/35 bg-sky-500/10 shadow-[0_0_24px_rgba(56,189,248,0.22)] backdrop-blur-md transition-all duration-300 group-hover:border-sky-300/70 group-hover:bg-sky-500/20 group-hover:shadow-[0_0_30px_rgba(56,189,248,0.4)]">
              <CampusVerseMark size={28} />
            </div>
          </motion.button>
        </header>

        {/* Main Content Area */}
        <div className={`relative flex-1 w-full pointer-events-none ${
          activeView === 'about' ? 'flex flex-col items-center' : 'flex items-center justify-center mt-10'
        }`}>
          {activeView === 'home' && (
            <DestinationHub
              smoothScroll={smoothScroll}
              hubReady={hubReady}
              triggerTransition={triggerTransition}
              onSelect={onHubSelect}
            />
          )}

          <AnimatePresence mode="wait">
            {activeView === 'about' && (
              <AboutDrawer
                onBack={() => setActiveView('home')}
                onExplore={() => setActiveView('explore')}
              />
            )}

            {activeView === 'explore' && (
              <ExploreDrawer
                onBack={() => setActiveView('about')}
                onLaunchTours={launchCampusTours}
                onLaunchLabs={() => {
                  // Stub for Prompt 9 (Lab Simulators)
                  console.log('Lab Simulators selected');
                }}
              />
            )}

            {activeView === 'vrgames' && (
              <VrGamesGrid
                onBack={() => setActiveView('home')}
                onSelectGame={launchVRGame}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Controls */}
        <div className="flex flex-col items-center justify-end pb-8 pointer-events-auto gap-6 sm:pb-12">
          <AnimatePresence>
            {activeView === 'home' && menuState === 'home' && (
              <motion.div
                key="home-controls"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="flex flex-col items-center gap-6"
              >
                <button
                  type="button"
                  onClick={() => triggerTransition && triggerTransition(1)}
                  className="group flex flex-col items-center gap-2 opacity-70 hover:opacity-100 transition-opacity animate-bounce cursor-pointer bg-transparent border-0 outline-none"
                >
                  <span className="text-[10px] font-semibold tracking-[0.2em] text-white group-hover:text-[#38bdf8] group-hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.5)] transition-all uppercase">Scroll or Tap to Enter</span>
                  <ChevronDown size={16} className="text-white group-hover:text-[#38bdf8] transition-colors" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
};

export default UIOverlay;
