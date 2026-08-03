import React from 'react';
import { BrandBadge } from '../../ui/BrandBadge';

interface PressQuote {
  publication: string;
  quote: string;
  issue: string;
}

const pressQuotes: PressQuote[] = [
  {
    publication: 'VOGUE',
    quote: 'AURELIA переосмысляет концепцию современной тихой роскоши через безупречную геометрию кроя.',
    issue: 'ОСЕНЬ / ЗИМА 2026',
  },
  {
    publication: 'GQ',
    quote: 'Эталонный тейлоринг. Каждая модель коллекции обладает редким чувством пропорций.',
    issue: 'СПЕЦИАЛЬНЫЙ ВЫПУСК',
  },
  {
    publication: 'HARPER\'S BAZAAR',
    quote: 'Чистая поэзия материалов: кашемир и шерсть высочайшей пробы в архитектурном исполнении.',
    issue: 'EDITORIAL SELECTION',
  },
  {
    publication: 'L\'OFFICIEL',
    quote: 'Бренд, создающий концептуальные инвестиционные вещи вне веяний быстрой моды.',
    issue: 'HIGH FASHION ISSUE',
  },
];

export function PressSection() {
  return (
    <section className="py-6 lg:py-10 bg-[var(--color-bg)] transition-colors duration-500">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-10 lg:px-16">

        {/* Section Header */}
        <div className="mb-4 sm:mb-6 max-w-xl">
          <BrandBadge number="VI" label="EDITORIAL VALIDATION" className="mb-2 sm:mb-5" />
          <h2 className="font-serif text-xl sm:text-4xl font-normal leading-tight text-stone-950 dark:text-[#f0ebe2]">
            Мировая пресса<br />о коллекции AURELIA
          </h2>
        </div>

        {/* Press Quotes Grid (2 columns on mobile) */}
        <div className="grid gap-3 sm:gap-10 grid-cols-2 lg:grid-cols-4">
          {pressQuotes.map((item) => (
            <div
              key={item.publication}
              className="flex flex-col justify-between group"
            >
              {/* Gold accent line above */}
              <div className="h-px w-full bg-[#9c7a46]/30 mb-3 sm:mb-8 transition-all duration-500 group-hover:bg-[#9c7a46]" />

              <div className="flex-1">
                <h3 className="font-serif text-sm sm:text-xl font-normal uppercase tracking-[0.14em] sm:tracking-[0.18em] text-stone-950 dark:text-[#f0ebe2]">
                  {item.publication}
                </h3>
                <p className="mt-2 sm:mt-5 text-[10.5px] sm:text-xs leading-[1.6] sm:leading-[1.85] text-stone-600 dark:text-[#a09990] italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="mt-3 sm:mt-8">
                <span className="font-mono text-[7.5px] sm:text-[9px] uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#9c7a46]">
                  {item.issue}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
