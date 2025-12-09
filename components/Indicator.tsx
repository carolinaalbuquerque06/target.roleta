import React from 'react';

const Indicator: React.FC = () => {
  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-20 filter drop-shadow-lg">
       <svg viewBox="0 0 100 100" className="w-full h-full">
         <path 
            d="M 50 100 L 20 20 Q 50 0 80 20 Z" 
            fill="#0f213c" 
            stroke="white" 
            strokeWidth="3"
         />
       </svg>
    </div>
  );
};

export default Indicator;