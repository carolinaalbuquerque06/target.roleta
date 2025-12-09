import React, { useState, useCallback } from 'react';
import Wheel from './components/Wheel';
import SpinButton from './components/SpinButton';
import Indicator from './components/Indicator';
import ResultModal from './components/ResultModal';
import LogoPlaceholder from './components/LogoPlaceholder';
import { determineWinner, calculateRotationForSegment } from './utils/wheelUtils';
import { PrizeSegment } from './types';
import { SEGMENTS, SPIN_DURATION_MS } from './constants';

const App: React.FC = () => {
  const [rotation, setRotation] = useState<number>(0);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [winner, setWinner] = useState<PrizeSegment | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);

  const handleSpin = useCallback(() => {
    if (isSpinning) return;

    // 1. Determine winner immediately
    const winningSegment = determineWinner();
    setWinner(winningSegment);
    setIsSpinning(true);

    // 2. Calculate target rotation
    const newRotation = calculateRotationForSegment(winningSegment.id, rotation, SEGMENTS.length);
    setRotation(newRotation);

    // 3. Wait for animation to finish
    setTimeout(() => {
      setIsSpinning(false);
      setShowModal(true);
    }, SPIN_DURATION_MS);
  }, [isSpinning, rotation]);

  const handleCloseModal = () => {
    setShowModal(false);
    // Optional: Reset rotation logic if needed, but keeping it cumulative is smoother
  };

  return (
    <div className="min-h-screen w-full bg-[#bfc2c7] flex flex-col items-center justify-center gap-12 py-12 px-4 overflow-hidden relative selection:bg-none">
      
      {/* Background Decorative Elements (Optional) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-white rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-[#106ba1] rounded-full blur-[120px]" />
      </div>

      {/* Header / Logo */}
      <header className="z-10 w-full flex justify-center shrink-0">
        <LogoPlaceholder />
      </header>

      {/* Main Wheel Container */}
      <main className="flex items-center justify-center w-full max-w-[1080px] relative z-10 shrink-0">
        <div className="relative w-[90vw] h-[90vw] max-w-[600px] max-h-[600px] aspect-square">
          {/* Static Triangle Indicator */}
          <Indicator />
          
          {/* The Wheel */}
          <div className="w-full h-full p-2"> 
             <Wheel 
               rotation={rotation} 
               transitionDuration={`${SPIN_DURATION_MS}ms`}
             />
          </div>
        </div>
      </main>

      {/* Controls */}
      <footer className="z-10 shrink-0">
        <SpinButton onClick={handleSpin} disabled={isSpinning} />
      </footer>

      {/* Modal Overlay */}
      <ResultModal 
        isOpen={showModal} 
        prize={winner} 
        onClose={handleCloseModal} 
      />
      
      {/* Global Style for easing */}
      <style>{`
        /* This overrides the inline style slightly if needed, but we passed it to the component. 
           We enforce the cubic-bezier here just in case. */
        .w-full.h-full {
          transition-timing-function: cubic-bezier(0.25, 0.1, 0.25, 1);
        }
      `}</style>
    </div>
  );
};

export default App;