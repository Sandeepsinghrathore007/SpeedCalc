import React, { useEffect, useRef } from 'react';
import { useGameStore } from './store/useGameStore';
import { TopHeader } from './components/layout/TopHeader';
import { PracticeChooser } from './components/home/PracticeChooser';
import { ArithmeticModule } from './components/modules/arithmetic/ArithmeticModule';
import { SquaresModule } from './components/modules/squares/SquaresModule';
import { CubesModule } from './components/modules/cubes/CubesModule';
import { FractionsModule } from './components/modules/fractions/FractionsModule';
import { PrimesModule } from './components/modules/primes/PrimesModule';
import { ReasoningModule } from './components/modules/reasoning/ReasoningModule';
import { HintModal } from './components/modals/HintModal';
import { AuditModal } from './components/modals/AuditModal';
import { RedrillModal } from './components/modals/RedrillModal';
import { ShortcutsModal } from './components/modals/ShortcutsModal';
import { MobileNumpad } from './components/layout/MobileNumpad';

export const App: React.FC = () => {
  const {
    activeView,
    activeTab,
    activeModal,
    closeModal,
    openModal,
    isTimerRunning,
    tickTimer,
  } = useGameStore();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [activeView, activeTab]);

  // Background ticker for session countdown / stopwatch
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        tickTimer();
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, tickTimer]);

  useEffect(() => {
    const handleGlobalKeys = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeModal) {
        closeModal();
      } else if (e.key === '?' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        e.preventDefault();
        openModal('shortcuts');
      }
    };
    window.addEventListener('keydown', handleGlobalKeys);
    return () => window.removeEventListener('keydown', handleGlobalKeys);
  }, [activeModal, closeModal, openModal]);

  return (
    <div className="h-screen supports-[height:100dvh]:h-[100dvh] w-full overflow-hidden bg-[#070908] text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-white">
      {/* Top Navbar */}
      <TopHeader />

      {/* Center-Aligned Main Content Workspace */}
      <main
        ref={mainRef}
        className={`flex-1 w-full overflow-y-auto flex flex-col items-center min-w-0 ${
          activeView === 'practice'
            ? 'px-2 py-2 sm:px-4 sm:py-3'
            : 'px-3 py-4 sm:px-6 sm:py-6'
        }`}
      >
        <div
          className={`w-full my-auto mx-auto flex flex-col items-center justify-center ${
            activeView === 'practice' ? 'max-w-7xl' : 'max-w-5xl'
          }`}
        >
          {activeView === 'home' ? (
            <PracticeChooser />
          ) : (
            <>
              {(activeTab === 'multiplication' || activeTab === 'tables') && (
                <ArithmeticModule operation="multiply" />
              )}
              {activeTab === 'addition' && (
                <ArithmeticModule operation="add" />
              )}
              {activeTab === 'subtraction' && (
                <ArithmeticModule operation="subtract" />
              )}
              {activeTab === 'squares' && <SquaresModule />}
              {activeTab === 'cubes' && <CubesModule />}
              {activeTab === 'fractions' && <FractionsModule />}
              {activeTab === 'primes' && <PrimesModule />}
              {activeTab === 'reasoning' && <ReasoningModule />}
            </>
          )}
        </div>
      </main>

      {/* Mobile Touch Numpad Dock (only during active numeric practice) */}
      {activeView === 'practice' && activeTab !== 'primes' && <MobileNumpad />}

      {/* Global Modals */}
      <HintModal />
      <AuditModal />
      <RedrillModal />
      <ShortcutsModal />
    </div>
  );
};

export default App;
