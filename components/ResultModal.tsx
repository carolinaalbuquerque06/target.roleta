import React, { useEffect } from 'react';
import { PrizeSegment } from '../types';
import { Gift, X } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ResultModalProps {
  isOpen: boolean;
  prize: PrizeSegment | null;
  onClose: () => void;
}

const ResultModal: React.FC<ResultModalProps> = ({ isOpen, prize, onClose }) => {
  
  useEffect(() => {
    if (isOpen && prize) {
      // Trigger confetti
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#106ba1', '#19274c', '#ffffff', '#FFD700']
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#106ba1', '#19274c', '#ffffff', '#FFD700']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };

      frame();
    }
  }, [isOpen, prize]);

  if (!isOpen || !prize) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl p-8 max-w-lg w-full text-center relative shadow-2xl transform scale-100 animate-in zoom-in-95 duration-300 border-4 border-[#106ba1]">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-2"
        >
          <X size={32} />
        </button>

        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Gift size={48} className="text-[#106ba1]" />
        </div>

        <h2 className="text-2xl font-bold text-gray-500 mb-2 uppercase tracking-wide">
          Parabéns! Você ganhou:
        </h2>
        
        <h3 className="text-4xl md:text-5xl font-extrabold text-[#19274c] mb-8 leading-tight">
          {prize.label}
        </h3>

        <p className="text-gray-500 mb-8 text-lg">
          Tire uma foto ou chame um atendente para resgatar seu prêmio.
        </p>

        <button
          onClick={onClose}
          className="w-full bg-[#19274c] text-white py-4 rounded-xl text-xl font-bold hover:bg-[#106ba1] transition-colors shadow-lg"
        >
          Continuar
        </button>
      </div>
    </div>
  );
};

export default ResultModal;