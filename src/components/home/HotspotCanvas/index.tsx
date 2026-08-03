'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import type { Product } from '../../../types/home';
import { BagIcon, CloseIcon } from '../../ui/Icons';
import { BrandBadge } from '../../ui/BrandBadge';
import { homeImages } from '../../../lib/homeImages';

interface Hotspot {
  id: string;
  x: number; // Percentage X position
  y: number; // Percentage Y position
  product: Product;
}

interface HotspotCanvasProps {
  onQuickView?: (product: Product) => void;
  onAddToCart?: (product: Product, size: string) => void;
}

const sampleHotspots: Hotspot[] = [
  {
    id: 'hs-1',
    x: 46,
    y: 35,
    product: {
      id: 'prod-1',
      title: 'Двубортный тренч Aurelia',
      price: '28 500 ₽',
      numericPrice: 28500,
      image: homeImages.trench,
      sizes: ['S', 'M', 'L'],
      description: 'Премиальная итальянская шерсть с водоотталкивающей пропиткой.',
    },
  },
  {
    id: 'hs-2',
    x: 62,
    y: 65,
    product: {
      id: 'prod-3',
      title: 'Кожаный Tote Sculpted',
      price: '19 200 ₽',
      numericPrice: 19200,
      image: homeImages.tote,
      sizes: ['One Size'],
      description: 'Телячья кожа ручной выделки с латунной фурнитурой.',
    },
  },
];

export function HotspotCanvas({ onQuickView, onAddToCart }: HotspotCanvasProps) {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(sampleHotspots[0]);

  return (
    <section className="relative my-12 sm:my-24 overflow-hidden bg-[#0c0b09] py-12 sm:py-28 text-white">
      {/* Background Ambient Lighting */}
      <div
        className="pointer-events-none absolute left-1/3 top-0 h-[600px] w-[600px]"
        style={{
          background: 'radial-gradient(circle, rgba(156,122,70,0.12) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#9c7a46]/40 to-transparent" />

      <div className="mx-auto max-w-[1600px] px-3 sm:px-10 lg:px-16">
        {/* Header Title with Signature Brand Badge */}
        <div className="mb-8 sm:mb-16 flex flex-col md:flex-row md:items-end md:justify-between border-b border-white/10 pb-6 sm:pb-8">
          <div>
            <BrandBadge number="V" label="RUNWAY SHOWCASE" dark className="mb-2 sm:mb-4" />
            <h2 className="font-serif text-xl sm:text-4xl font-normal leading-tight text-white">
              Исследуйте образ <span className="italic text-[#9c7a46]">в деталях</span>
            </h2>
          </div>
          <p className="mt-2 md:mt-0 max-w-md text-[11px] sm:text-sm text-stone-400">
            Нажмите на интерактивные светящиеся точки на модели, чтобы изучить характеристики предметов одежды.
          </p>
        </div>

        {/* Canvas Grid */}
        <div className="grid grid-cols-12 gap-4 sm:gap-8 items-center">
          {/* Main Hotspot Photo Frame with AURELIA Hairline Inset */}
          <div className="relative col-span-12 lg:col-span-8 aspect-[3/4] sm:aspect-[4/3] lg:aspect-[16/10] w-full overflow-hidden bg-stone-900 aurelia-image-frame aurelia-image-frame-dark shadow-2xl">
            <Image
              src={homeImages.lookbookLead}
              alt="Интерактивный лукбук AURELIA"
              fill
              sizes="(min-width: 1024px) 65vw, 100vw"
              className="object-cover object-center brightness-90"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 z-10" />

            {/* Render Pulsing Hotspot Pins */}
            {sampleHotspots.map((hs) => {
              const isActive = activeHotspot?.id === hs.id;

              return (
                <div
                  key={hs.id}
                  style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  <button
                    onClick={() => setActiveHotspot(isActive ? null : hs)}
                    className="group relative flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur transition hover:scale-125 focus:outline-none"
                    aria-label={`Просмотреть ${hs.product.title}`}
                    type="button"
                  >
                    {/* Pulsing ring animation */}
                    <span className="absolute inset-0 rounded-full bg-[#9c7a46] opacity-75 animate-ping" />
                    <span
                      className={`relative h-3 w-3 sm:h-4 sm:w-4 rounded-full transition-colors ${
                        isActive ? 'bg-[#9c7a46] ring-2 sm:ring-4 ring-white' : 'bg-white group-hover:bg-[#9c7a46]'
                      }`}
                    />
                  </button>
                </div>
              );
            })}

            {/* Watermark Overlay */}
            <div className="pointer-events-none absolute bottom-4 left-6 sm:bottom-6 sm:left-8 font-serif text-4xl sm:text-8xl font-bold uppercase tracking-widest text-white/5 select-none z-10">
              AURELIA
            </div>
          </div>

          {/* Right Floating Product Detail Card */}
          <div className="col-span-12 lg:col-span-4 flex flex-col justify-center">
            {activeHotspot ? (
              <div className="relative border border-white/15 bg-white/6 p-4 sm:p-8 backdrop-blur-xl shadow-2xl animate-fade-up">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9c7a46]">
                    A · 0{sampleHotspots.indexOf(activeHotspot) + 1} / ДЕТАЛЬ
                  </span>
                  <button
                    onClick={() => setActiveHotspot(null)}
                    className="text-stone-400 hover:text-white"
                  >
                    <CloseIcon className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-6 flex gap-4">
                  <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden bg-stone-800 border border-white/10">
                    <Image
                      src={activeHotspot.product.image}
                      alt={activeHotspot.product.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <h3 className="font-serif text-xl font-normal text-white">
                      {activeHotspot.product.title}
                    </h3>
                    <p className="mt-1 font-serif text-lg font-normal text-[#9c7a46]">
                      {activeHotspot.product.price}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-stone-300">
                      {activeHotspot.product.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between gap-3">
                  <button
                    onClick={() => onQuickView?.(activeHotspot.product)}
                    className="flex-1 border border-white/30 py-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white hover:bg-white hover:text-stone-950 transition"
                  >
                    Подробнее
                  </button>
                  <button
                    onClick={() =>
                      onAddToCart?.(activeHotspot.product, activeHotspot.product.sizes[0] || 'M')
                    }
                    className="flex items-center justify-center gap-2 bg-[#9c7a46] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:bg-[#836437] transition"
                  >
                    <BagIcon className="h-4 w-4" />
                    Купить
                  </button>
                </div>
              </div>
            ) : (
              <div className="border border-dashed border-white/20 p-8 text-center text-stone-400">
                <p className="font-serif text-lg text-white">Нажмите на светящуюся точку</p>
                <p className="mt-2 text-xs text-stone-400">
                  Выберите любой предмет на модели слева, чтобы посмотреть характеристики и цену.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
