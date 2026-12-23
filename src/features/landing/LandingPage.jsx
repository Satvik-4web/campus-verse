import React, { useState, useRef, useCallback, useEffect, Suspense, lazy } from 'react';
import { useLocation } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { motion, AnimatePresence, useMotionValue, useSpring, useMotionValueEvent, useTransform } from 'framer-motion';
import UIOverlay from '../hub/UIOverlay';
import { DriftKeyframes, DriftBlob, Starfield } from '../../components/AmbientField';

// Lazy-load heavy 3D WebGL bundle
const Scene = lazy(() => import('../../components/Scene'));

export function LandingPage() {
  const location = useLocation();
  const shouldOpenHub = Boolean(location.state?.openHub);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const scrollProgress = useMotionValue(shouldOpenHub ? 1 : 0);
  const smoothScroll = useSpring(scrollProgress, {
    stiffness: 80,
    damping: 26,
    mass: 1,
    restDelta: 0.0001,
  });

  const [menuState, setMenuState] = useState(shouldOpenHub ? 'logos' : 'home');
  const [activeView, setActiveView] = useState('home');
  const isTransitioning = false;

  useEffect(() => {
    if (shouldOpenHub) {
      scrollProgress.set(1);
      smoothScroll.jump(1);
      setMenuState('logos');
    }
  }, [shouldOpenHub, scrollProgress, smoothScroll]);

  const containerRef = useRef(null);
  const touchLastY = useRef(0);
  const activeViewRef = useRef(activeView);

  useEffect(() => {
    activeViewRef.current = activeView;
    if (activeView !== 'home') scrollProgress.set(1);
  }, [activeView, scrollProgress]);

  useMotionValueEvent(smoothScroll, "change", (latest) => {
    if (latest < 0.3) {
      if (menuState !== 'home') setMenuState('home');
    } else if (latest < 0.7) {
      if (menuState !== 'pipes') setMenuState('pipes');
    } else {
      if (menuState !== 'logos') setMenuState('logos');
    }
  });

  const mouseXSpring = useSpring(x, { stiffness: 50, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 50, damping: 20 });
  const rotateXSpring = useSpring(rotateX, { stiffness: 50, damping: 20 });
  const rotateYSpring = useSpring(rotateY, { stiffness: 50, damping: 20 });

  const bgOpacity = useTransform(smoothScroll, [0.04, 0.36], [1, 0]);
  const flashOpacity = useTransform(smoothScroll, [0.5, 0.68, 0.88], [0, 0.16, 0]);

  const handleMouseMove = (e) => {
    const normX = e.clientX / window.innerWidth - 0.5;
    const normY = e.clientY / window.innerHeight - 0.5;

    x.set(normX * -60);
    y.set(normY * -60);
    rotateX.set(normY * 15);
    rotateY.set(normX * -15);
  };

  const triggerTransition = useCallback((direction) => {
    if (direction > 0) {
      scrollProgress.set(1);
    } else if (direction < 0) {
      scrollProgress.set(0);
    }
  }, [scrollProgress]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e) => {
      if (activeViewRef.current !== 'home') return;
      e.preventDefault();
      
      if (e.deltaY > 20) {
        triggerTransition(1);
      } else if (e.deltaY < -20) {
        triggerTransition(-1);
      }
    };

    const onTouchStart = (e) => {
      touchLastY.current = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (activeViewRef.current !== 'home') return;
      e.preventDefault();
      const yNow = e.touches[0].clientY;
      const delta = touchLastY.current - yNow;
      
      if (delta > 40) {
        triggerTransition(1);
      } else if (delta < -40) {
        triggerTransition(-1);
      }
    };

    const onKeyDown = (e) => {
      if (activeViewRef.current !== 'home') return;
      if (e.target.closest && e.target.closest('button, a, input, textarea')) return;
      
      if (['ArrowDown', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault();
        triggerTransition(1);
      } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        triggerTransition(-1);
      } else if (e.key === 'Home') {
        scrollProgress.set(0);
      } else if (e.key === 'End') {
        scrollProgress.set(1);
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [triggerTransition, scrollProgress]);

  return (
    <div
      ref={containerRef}
      className="relative w-screen h-screen overflow-hidden perspective-1000 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#0e2547] via-[#050e21] to-[#01040c]"
      onMouseMove={handleMouseMove}
      style={{
        perspective: '1000px',
        touchAction: 'none',
        overscrollBehavior: 'none',
      }}
    >
      {/* Background Big Text */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none overflow-hidden"
        style={{
          x: mouseXSpring,
          y: mouseYSpring,
          rotateX: rotateXSpring,
          rotateY: rotateYSpring,
          opacity: bgOpacity,
          transformStyle: 'preserve-3d'
        }}
      >
        <h1 className="sr-only">Campus Verse</h1>
        <svg
          viewBox="0 0 1200 560"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className="w-[92vw] max-w-[1400px] h-auto max-h-[82vh] select-none overflow-visible drop-shadow-[0_0_65px_rgba(56,189,248,0.32)]"
        >
          <defs>
            <linearGradient id="cv-hero-grad-top" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.82" />
              <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.16" />
            </linearGradient>
            <linearGradient id="cv-hero-grad-bot" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.72" />
              <stop offset="55%" stopColor="#0ea5e9" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#0369a1" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <text
            x="600"
            y="245"
            textAnchor="middle"
            fontFamily="Inter, system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="248"
            letterSpacing="18"
            fill="url(#cv-hero-grad-top)"
            stroke="rgba(186,230,253,0.32)"
            strokeWidth="2"
          >
            CAMPUS
          </text>
          <text
            x="600"
            y="495"
            textAnchor="middle"
            fontFamily="Inter, system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="248"
            letterSpacing="26"
            fill="url(#cv-hero-grad-bot)"
            stroke="rgba(125,211,252,0.26)"
            strokeWidth="2"
          >
            VERSE
          </text>
        </svg>
      </motion.div>

      {/* 3D Canvas Background with Lazy-loaded Scene */}
      <div className="absolute inset-0 z-10 pointer-events-auto">
        <Canvas
          frameloop={activeView === 'home' ? 'always' : 'never'}
          dpr={[1, 1.25]}
          gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
          camera={{ position: [0, 0, 8], fov: 45 }}
        >
          <Suspense fallback={null}>
            <Scene menuState={menuState} smoothScroll={smoothScroll} isTransitioning={isTransitioning} />
          </Suspense>
        </Canvas>
      </div>

      {/* Ambient backdrop */}
      <AnimatePresence>
        {activeView !== 'home' && (
          <motion.div
            key="hub-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 z-[15] overflow-hidden pointer-events-none"
          >
            <DriftKeyframes />
            <DriftBlob preset="a" color="#38bdf8" opacity={0.16} blur={160} className="-left-[10%] top-[-15%] h-[65vh] w-[65vw]" />
            <DriftBlob preset="b" color="#3b82f6" opacity={0.14} blur={170} className="-right-[8%] bottom-[-10%] h-[60vh] w-[55vw]" />
            <Starfield
              layers={[
                { count: 40, speed: 0.045, radius: [0.5, 1.0], alpha: [0.15, 0.35] },
                { count: 20, speed: 0.09, radius: [0.9, 1.6], alpha: [0.25, 0.5] },
              ]}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Burst flash */}
      <motion.div
        className="absolute inset-0 z-30 pointer-events-none mix-blend-screen bg-[radial-gradient(circle_at_center,rgba(186,230,253,0.75),rgba(56,189,248,0.22)_45%,transparent_70%)]"
        style={{ opacity: flashOpacity }}
      />

      {/* 2D UI Overlay */}
      <UIOverlay
        menuState={menuState}
        activeView={activeView}
        setActiveView={setActiveView}
        smoothScroll={smoothScroll}
        triggerTransition={triggerTransition}
      />
    </div>
  );
}

export default LandingPage;
