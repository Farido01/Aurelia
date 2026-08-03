'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import type { Product } from '../../../types/home';
import { StaggerGroup, StaggerItem } from '../../motion';
import { HeartIcon, ArrowRightIcon } from '../../ui/Icons';
import { BrandBadge } from '../../ui/BrandBadge';

interface FeaturedProductsProps {
  products: Product[];
  onQuickView?: (product: Product) => void;
}

export function FeaturedProducts({ products, onQuickView }: FeaturedProductsProps) {
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({});

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Ratios for magazine masonry rhythm
  const aspectRatios = ['aspect-[3/4]', 'aspect-[4/5]', 'aspect-[3/4]'];

  return (
    <section id="new-arrivals" className="py-12 sm:py-24 lg:py-36 relative bg-[var(--color-bg)] transition-colors duration-500">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-10 lg:px-16">
        {/* Asymmetrical Header with Signature Brand Badge */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between border-b border-[#ddd5c4] dark:border-stone-800 pb-6 sm:pb-8 mb-8 sm:mb-16">
          <div>
            <BrandBadge number="III" label="НОВЫЕ ПОСТУПЛЕНИЯ" className="mb-2 sm:mb-3" />
            <h2 className="font-serif text-xl sm:text-3xl font-normal leading-tight text-stone-950 dark:text-[#f0ebe2]">
              Флагманские модели <span className="italic text-[#9c7a46]">сезона</span>
            </h2>
          </div>
          <div className="mt-3 md:mt-0 flex items-center gap-6">
            <span className="font-mono text-[8.5px] sm:text-[10px] uppercase tracking-[0.25em] sm:tracking-[0.28em] text-[#9c7a46]">
              AURELIA ARCHIVE · 03 SELECTIONS
            </span>
          </div>
        </div>

        {/* Editorial Masonry Grid (2 columns on mobile) */}
        <StaggerGroup className="grid gap-2.5 sm:gap-8 grid-cols-2 lg:grid-cols-3 items-start">
          {products.map((product, index) => {
            const isWish = !!wishlist[product.id];
            const ratioClass = aspectRatios[index % aspectRatios.length];
            const isSecond = index === 1;

            return (
              <StaggerItem
                key={product.id || product.title}
                hover="lift"
                as="article"
                className={isSecond ? 'lg:translate-y-8' : ''}
              >
                <div
                  onClick={() => onQuickView?.(product)}
                  className="group relative flex flex-col overflow-hidden bg-[var(--color-surface)] dark:bg-[#14120e] border border-[#e8e4dc]/80 dark:border-[#9c7a46]/25 aurelia-card-shadow transition-all duration-500 hover:border-[#9c7a46]/40 cursor-pointer"
                >
                  {/* Photo frame with AURELIA Hairline Frame */}
                  <div className={`relative ${ratioClass} w-full overflow-hidden bg-stone-900/10 dark:bg-stone-900 aurelia-image-frame`}>
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="(min-width: 1280px) 30vw, (min-width: 640px) 50vw, 50vw"
                      className="object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                    {product.hoverImage && (
                      <Image
                        src={product.hoverImage}
                        alt={`${product.title} альтернативный вид`}
                        fill
                        sizes="(min-width: 1280px) 30vw, (min-width: 640px) 50vw, 50vw"
                        className="object-cover opacity-0 transition duration-700 ease-out group-hover:opacity-100"
                      />
                    )}

                    {/* Signature Badge Tag */}
                    {product.badge && (
                      <div className="absolute left-2.5 top-2.5 sm:left-4 sm:top-4 z-20">
                        <span className="font-mono text-[7.5px] sm:text-[9px] uppercase tracking-[0.2em] sm:tracking-[0.25em] text-stone-900 dark:text-[#f0ebe2] bg-white/95 dark:bg-[#1c1a16]/90 px-2 py-0.5 sm:px-3 sm:py-1 border border-[#9c7a46]/30 backdrop-blur shadow-sm">
                          {product.badge}
                        </span>
                      </div>
                    )}

                    {/* Wishlist Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                      aria-label="Добавить в избранное"
                      className={`absolute right-2.5 top-2.5 sm:right-4 sm:top-4 z-20 flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/90 dark:bg-[#1c1a16]/90 backdrop-blur transition hover:scale-110 ${
                        isWish ? 'text-rose-600' : 'text-stone-700 dark:text-stone-200 hover:text-stone-950 dark:hover:text-white'
                      }`}
                      type="button"
                    >
                      <HeartIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" filled={isWish} />
                    </button>
                  </div>

                  {/* Info Section with Signature High-Fashion Details */}
                  <div className="flex flex-1 flex-col justify-between p-3 sm:p-8">
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <span className="font-mono text-[7.5px] sm:text-[9px] uppercase tracking-[0.2em] sm:tracking-[0.28em] text-[#9c7a46]">
                          {product.category || 'ПРЕМИУМ'}
                        </span>
                        <span className="font-serif text-sm sm:text-lg font-medium text-stone-950 dark:text-[#f0ebe2]">
                          {product.price}
                        </span>
                      </div>

                      <h3 className="mt-1 sm:mt-2 font-serif text-xs sm:text-lg font-normal text-stone-950 dark:text-[#f0ebe2] group-hover:text-[#9c7a46] transition-colors line-clamp-1 sm:line-clamp-none">
                        {product.title}
                      </h3>

                      <p className="mt-1 sm:mt-2 text-[10.5px] sm:text-xs leading-relaxed text-stone-600 dark:text-[#a09990] line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    {/* Refined Text Link */}
                    <div className="mt-3 sm:mt-6 pt-2 sm:pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                      <span className="font-mono text-[8.5px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.25em] text-stone-400 dark:text-[#a09990] group-hover:text-[#9c7a46] transition flex items-center gap-1.5 sm:gap-2">
                        Смотреть
                        <ArrowRightIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9c7a46]/40 group-hover:bg-[#9c7a46] transition-colors" />
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
