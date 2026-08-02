import React from 'react';

interface BrassEmblemProps {
  className?: string;
  lineWidth?: string; // e.g. "w-16", "w-24", "w-32"
  dotSize?: string;  // e.g. "w-2 h-2", "w-2.5 h-2.5"
}

export function BrassEmblem({
  className = '',
  lineWidth = 'w-20 sm:w-28',
  dotSize = 'w-2 h-2',
}: BrassEmblemProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Gradient brass line fading out to right */}
      <div className={`h-[1.5px] ${lineWidth} bg-gradient-to-r from-[#9c7a46] via-[#9c7a46]/70 to-transparent`} />
      {/* Brass signature dot with subtle glow */}
      <div className={`rounded-full bg-[#9c7a46] ${dotSize} shadow-[0_0_8px_rgba(156,122,70,0.6)] flex-shrink-0`} />
    </div>
  );
}
