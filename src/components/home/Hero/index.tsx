'use client';

import Image from 'next/image';
import Link from 'next/link';
import { homeImages } from '../../../lib/homeImages';
import { Magnetic, Reveal } from '../../motion';
import { ArrowRightIcon } from '../../ui/Icons';
import { BrandBadge } from '../../ui/BrandBadge';
import { BrassEmblem } from '../../ui/BrassEmblem';

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#e8e1d4] min-h-screen flex flex-col justify-between">

      {/* Full-bleed Background Image */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <Image
          src={homeImages.heroMain}
          alt="AURELIA — Кашемировое пальто Double-Face 2026"
          priority
          fill
          sizes="100vw"
          quality={95}
          className="object-cover object-[78%_center] lg:object-[83%_top]"
        />

        {/* Left gradient — light, lets the model breathe */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(108deg, #e2dbd0 0%, #e2dbd0 22%, rgba(226,219,208,0.85) 42%, rgba(226,219,208,0.40) 58%, rgba(226,219,208,0.05) 75%, transparent 88%)',
          }}
        />
        {/* Top gradient for header contrast */}
        <div
          className="absolute top-0 left-0 right-0 h-48"
          style={{ background: 'linear-gradient(180deg, rgba(226,219,208,0.35) 0%, transparent 100%)' }}
        />
      </div>

      {/* Signature Hairline Frame Border around Hero Canvas (Positioned ABOVE header near top edge) */}
      <div className="pointer-events-none absolute left-4 right-4 sm:left-8 sm:right-8 top-2 sm:top-3 bottom-4 sm:bottom-8 border border-[#9c7a46]/25 z-10 hidden sm:block" />

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col justify-center mx-auto w-full max-w-[1680px] px-4 sm:px-14 lg:px-24 xl:px-32 pt-20 sm:pt-36 lg:pt-44 pb-10 sm:pb-28 lg:pb-36">
        
        {/* Scrolled Grid: Left Content (Focused max-w-[620px]) + Right Shoppable Product Card */}
        <div className="grid grid-cols-12 items-end gap-4 sm:gap-8 w-full">

          {/* Left Column: Focused Text Column max-w-[620px] */}
          <div className="col-span-12 lg:col-span-7 xl:col-span-6 max-w-[620px]">
            <Reveal mode="hero">

              {/* Monogram Brand Badge */}
              <BrandBadge number="I" label="COLLECTION 2026" className="mb-4 sm:mb-8" />

              {/* Headline */}
              <h1
                className="font-serif font-normal leading-[1.06] tracking-tight text-stone-950"
                style={{ fontSize: 'clamp(1.6rem, 6.5vw, 4.8rem)' }}
              >
                <span className="block">Пальто Double-Face.</span>
                <span className="block font-serif italic mt-1 sm:mt-2 text-[#9c7a46]">
                  Архитектура формы.
                </span>
              </h1>

              {/* Signature Brass Emblem (Line + Dot) */}
              <div className="my-4 sm:my-7">
                <BrassEmblem lineWidth="w-16 sm:w-28" />
              </div>

              {/* E-Commerce Focused Subtitle */}
              <p className="max-w-[460px] text-xs sm:text-sm leading-[1.7] sm:leading-[1.8] text-[#3d3a35] font-normal">
                Флагманское двубортное пальто из двустороннего органического кашемира и шерсти Loro Piana. Создано вручную в ограниченном тираже 50 экземпляров.
              </p>

              {/* CTA Buttons */}
              <div className="mt-5 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-6">
                <Magnetic className="inline-flex w-full sm:w-auto">
                  <Link
                    href="#catalog"
                    className="group inline-flex h-[46px] sm:h-[54px] w-full sm:w-auto items-center justify-center gap-3 bg-[#0f0f0d] px-6 sm:px-10 text-[10px] sm:text-[11.5px] font-medium uppercase tracking-[0.2em] sm:tracking-[0.24em] text-white transition-all duration-300 hover:bg-[#2a2724] hover:gap-4 shadow-xl"
                  >
                    Смотреть модель в каталоге
                    <ArrowRightIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Magnetic>

                <Link
                  href="#new-arrivals"
                  className="group inline-flex items-center justify-center gap-2 font-mono text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-stone-800 transition-all duration-200 py-1.5 sm:py-0"
                >
                  <span className="border-b border-stone-600/50 pb-0.5 transition-colors group-hover:border-[#9c7a46] group-hover:text-[#9c7a46]">
                    Вся коллекция
                  </span>
                  <ArrowRightIcon className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#9c7a46]" />
                </Link>
              </div>

            </Reveal>
          </div>

          {/* Right Column: Floating E-Commerce Featured Model Tag */}
          <div className="col-span-12 lg:col-span-5 xl:col-span-6 flex justify-start lg:justify-end mt-6 lg:mt-0">
            <Reveal mode="fade" className="w-full sm:w-auto">
              <div className="group relative flex items-center gap-4 bg-white/90 dark:bg-[#14120e]/95 p-4 sm:p-5 border border-[#9c7a46]/35 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-all duration-500 hover:border-[#9c7a46] w-full sm:w-[340px]">
                
                {/* Product Thumbnail */}
                <div className="relative h-20 sm:h-24 w-16 sm:w-18 flex-shrink-0 overflow-hidden bg-stone-900 border border-stone-200/50 dark:border-stone-800">
                  <Image
                    src={homeImages.heroMain}
                    alt="Пальто кашемировое Aurelia"
                    fill
                    className="object-cover object-top"
                  />
                  <div className="absolute top-1 left-1 bg-[#9c7a46] text-white text-[7px] sm:text-[7.5px] font-mono font-bold px-1 py-0.5 uppercase tracking-wider">
                    NEW
                  </div>
                </div>

                {/* Product Meta & Direct Action */}
                <div className="flex-1 min-w-0">
                  <span className="font-mono text-[8px] sm:text-[8.5px] font-semibold uppercase tracking-[0.28em] text-[#9c7a46]">
                    МОДЕЛЬ № 01 · 2026
                  </span>
                  <h3 className="mt-0.5 sm:mt-1 font-serif text-xs sm:text-sm font-normal text-stone-950 dark:text-[#f0ebe2] truncate">
                    Пальто Double-Face
                  </h3>
                  <p className="mt-0.5 sm:mt-1 font-serif text-sm sm:text-base font-medium text-stone-950 dark:text-[#f0ebe2]">
                    240 000 ₽
                  </p>

                  <Link
                    href="#new-arrivals"
                    className="mt-2 inline-flex items-center gap-1.5 font-mono text-[8.5px] sm:text-[9px] font-semibold uppercase tracking-[0.24em] text-[#9c7a46] hover:text-stone-950 dark:hover:text-white transition-colors"
                  >
                    Купить модель
                    <ArrowRightIcon className="h-3 w-3" />
                  </Link>
                </div>

              </div>
            </Reveal>
          </div>

        </div>
      </div>

    </section>
  );
}
