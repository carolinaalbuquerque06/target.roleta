import React from 'react';

interface SpinButtonProps {
  onClick: () => void;
  disabled: boolean;
}

const SpinButton: React.FC<SpinButtonProps> = ({ onClick, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative px-12 py-6 rounded-full 
        text-3xl font-black tracking-widest uppercase text-white
        transition-all duration-300 transform
        ${disabled 
          ? 'bg-gray-400 cursor-not-allowed scale-95 opacity-80' 
          : 'bg-gradient-to-r from-[#106ba1] to-[#19274c] hover:scale-105 hover:shadow-[0_0_30px_rgba(16,107,161,0.6)] active:scale-95 shadow-xl border-4 border-white/20'
        }
      `}
    >
      {disabled ? 'Girando...' : 'Girar'}
      
      {!disabled && (
        <span className="absolute inset-0 rounded-full bg-white/20 animate-pulse"></span>
      )}
    </button>
  );
};

export default SpinButton;