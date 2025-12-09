import React, { useMemo } from 'react';
import { SEGMENTS } from '../constants';

interface WheelProps {
  rotation: number;
  transitionDuration: string;
}

const Wheel: React.FC<WheelProps> = ({ rotation, transitionDuration }) => {
  const radius = 50;
  const center = 50;
  
  // Create wheel segments
  const wheelSegments = useMemo(() => {
    const totalSegments = SEGMENTS.length;
    const anglePerSegment = 360 / totalSegments;

    return SEGMENTS.map((segment, index) => {
      // Calculate angles
      // We shift by -90 degrees so 0 degrees starts at 12 o'clock
      const startAngle = (index * anglePerSegment) - 90 - (anglePerSegment / 2);
      const endAngle = startAngle + anglePerSegment;

      // Convert polar to cartesian
      const x1 = center + radius * Math.cos((Math.PI * startAngle) / 180);
      const y1 = center + radius * Math.sin((Math.PI * startAngle) / 180);
      const x2 = center + radius * Math.cos((Math.PI * endAngle) / 180);
      const y2 = center + radius * Math.sin((Math.PI * endAngle) / 180);

      // SVG Path command
      // M: Move to center
      // L: Line to start point on circumference
      // A: Arc to end point on circumference (rx ry x-axis-rotation large-arc-flag sweep-flag x y)
      // L: Line back to center
      const d = `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} L ${center} ${center} Z`;

      // Text rotation
      // Place text at the middle of the slice, further out
      const midAngle = startAngle + (anglePerSegment / 2);
      const textRadius = radius * 0.65; // Position text at 65% of radius
      const tx = center + textRadius * Math.cos((Math.PI * midAngle) / 180);
      const ty = center + textRadius * Math.sin((Math.PI * midAngle) / 180);
      
      // Rotate text to align with the slice center
      // +90 to make text perpendicular to radius (readable around circle) or just align with radius
      // Let's align with radius: `midAngle + 90` makes it tangent? No, `midAngle` aligns with radius pointing out.
      // Usually for wheels, text is radial.
      const textRotation = midAngle + 90; // Add 90 for radial alignment if text is horizontal by default

      // Split label if it has two words for better fit
      const words = segment.label.split(' ');
      const isMultiLine = words.length > 1 && segment.label.length > 10;

      return (
        <g key={segment.id}>
          <path 
            d={d} 
            fill={segment.color} 
            stroke="white" 
            strokeWidth="0.5"
            className="drop-shadow-sm"
          />
          <text
            x={tx}
            y={ty}
            fill={segment.textColor}
            fontSize="3.8"
            fontWeight="700"
            textAnchor="middle"
            dominantBaseline="middle"
            transform={`rotate(${midAngle + 90}, ${tx}, ${ty})`}
            style={{ textShadow: '0px 1px 2px rgba(0,0,0,0.3)' }}
          >
             {isMultiLine ? (
                <>
                  <tspan x={tx} dy="-2">{words.slice(0, Math.ceil(words.length/2)).join(' ')}</tspan>
                  <tspan x={tx} dy="4.5">{words.slice(Math.ceil(words.length/2)).join(' ')}</tspan>
                </>
             ) : (
                segment.label
             )}
          </text>
        </g>
      );
    });
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Outer Border/Shadow for Depth */}
      <div className="absolute inset-0 rounded-full border-8 border-white/20 shadow-2xl transform scale-[1.02]"></div>
      
      {/* The Rotating Wheel */}
      <div 
        className="w-full h-full"
        style={{ 
          transform: `rotate(${rotation}deg)`,
          transition: `transform ${transitionDuration}`,
        }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xl">
           <defs>
            <filter id="inner-shadow">
               <feOffset dx="0" dy="0" />
               <feGaussianBlur stdDeviation="2" result="offset-blur" />
               <feComposite operator="out" in="SourceGraphic" in2="offset-blur" result="inverse" />
               <feFlood floodColor="black" floodOpacity="0.2" result="color" />
               <feComposite operator="in" in="color" in2="inverse" result="shadow" />
               <feComposite operator="over" in="shadow" in2="SourceGraphic" />
            </filter>
           </defs>
          <circle cx="50" cy="50" r="49" fill="#163f5b" />
          {wheelSegments}
          
          {/* Center Hub */}
          <circle cx="50" cy="50" r="8" fill="white" className="shadow-lg" />
          <circle cx="50" cy="50" r="6" fill="#19274c" />
          <path d="M 50 46 L 52 50 L 48 50 Z" fill="white" /> {/* Small detail in center */}
        </svg>
      </div>
    </div>
  );
};

export default Wheel;