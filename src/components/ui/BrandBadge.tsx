import React from 'react';

interface BrandBadgeProps {
  number: string;
  label: string;
  className?: string;
  dark?: boolean;
}

export function BrandBadge({ number, label, className = '', dark = false }: BrandBadgeProps) {
  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      {/* Signature AURELIA Monogram Brass Pin */}
      <div className="flex items-center justify-center w-5 h-5 rounded-full border border-[#9c7a46]/50 bg-[#9c7a46]/10 text-[#9c7a46] font-serif text-[10px] font-bold italic tracking-tighter shadow-[0_0_10px_rgba(156,122,70,0.15)]">
        A
      </div>

      {/* Roman Index Marker */}
      <span className="font-mono text-[9px] font-bold uppercase tracking-[0.35em] text-[#9c7a46]">
        Nº {number}
      </span>

      {/* Signature Hairline Divider */}
      <div className="flex items-center gap-1.5">
        <span className="h-px w-6 bg-gradient-to-r from-[#9c7a46] to-transparent" />
        <span className="w-1 h-1 rounded-full bg-[#9c7a46]" />
      </div>

      {/* Category Label */}
      <span className={`text-[9.5px] font-mono uppercase tracking-[0.28em] ${dark ? 'text-stone-400' : 'text-stone-500'}`}>
        {label}
      </span>
    </div>
  );
}
