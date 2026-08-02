'use client';

import React from 'react';
import { SparklesIcon } from '../../ui/Icons';

interface StatementTickerProps {
  textItems?: string[];
}

const defaultItems = [
  'АРХИТЕКТУРНЫЙ КРОЙ',
  'ТИХАЯ РОСКОШЬ',
  'ЛИМИТИРОВАННЫЙ ТИРАЖ',
  'НАТУРАЛЬНЫЙ КАШЕМИР И ШЕРСТЬ',
  'ПАРИЖ • МИЛАН • МОСКВА',
  'AURELIA STUDIO 2026',
];

export function StatementTicker({ textItems = defaultItems }: StatementTickerProps) {
  return (
    <div className="relative w-full overflow-hidden border-y border-stone-900 bg-stone-950 py-5 text-white my-8">
      {/* Subtle Gold Edge Glow */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-stone-950 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-stone-950 to-transparent z-10" />

      <div className="flex w-max animate-[marquee_28s_linear_infinite] items-center gap-12 whitespace-nowrap">
        {[...textItems, ...textItems, ...textItems].map((item, idx) => (
          <div key={idx} className="flex items-center gap-12">
            <span className="font-serif text-sm sm:text-base font-normal tracking-[0.35em] uppercase text-stone-200">
              {item}
            </span>
            <SparklesIcon className="h-4 w-4 text-[#c5a880] flex-shrink-0" />
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
      `}</style>
    </div>
  );
}
