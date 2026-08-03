'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import type { Product, ColorOption } from '../../types/home';
import { CloseIcon, HeartIcon, BagIcon, StarIcon, CheckIcon, ShieldIcon, TruckIcon } from './Icons';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, selectedSize: string, selectedColor?: ColorOption, quantity?: number) => void;
}

export function QuickViewModal({ product, onClose, onAddToCart }: QuickViewModalProps) {
  if (!product) return null;

  const defaultSize = product.sizes?.[0] || 'M';
  const defaultColor = product.colors?.[0];

  const [selectedSize, setSelectedSize] = useState<string>(defaultSize);
  const [selectedColor, setSelectedColor] = useState<ColorOption | undefined>(defaultColor);
  const [quantity, setQuantity] = useState<number>(1);
  const [isWishlisted, setIsWishlisted] = useState<boolean>(false);
  const [addedSuccess, setAddedSuccess] = useState<boolean>(false);

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-xl sm:rounded-2xl bg-white shadow-2xl transition-all border border-[#e8e4dc]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 sm:right-4 sm:top-4 z-20 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-stone-200 bg-white/80 text-stone-700 backdrop-blur transition hover:bg-stone-900 hover:text-white"
          aria-label="Закрыть"
        >
          <CloseIcon className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image */}
          <div className="relative aspect-[4/5] sm:aspect-[3/4] w-full overflow-hidden bg-[#f7f5f0] md:min-h-[520px]">
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-center"
              priority
            />
            {product.badge && (
              <span className="absolute left-3 top-3 sm:left-4 sm:top-4 rounded-full border border-white/80 bg-white/90 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-stone-900 shadow-sm backdrop-blur">
                {product.badge}
              </span>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-between p-4 sm:p-8">
            <div>
              <div className="flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#c5a880]">
                <span>{product.category || 'Коллекция'}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <StarIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  <span className="font-semibold text-stone-900">{product.rating || 4.9}</span>
                  <span className="text-stone-500">({product.reviewsCount || 28})</span>
                </div>
              </div>

              <h2 className="mt-2 sm:mt-3 font-serif text-xl sm:text-3xl font-semibold leading-tight text-stone-950">
                {product.title}
              </h2>

              <p className="mt-1 sm:mt-2 text-lg sm:text-2xl font-medium tracking-tight text-stone-900">
                {product.price}
              </p>

              <p className="mt-2 sm:mt-4 text-xs sm:text-sm leading-relaxed text-stone-600">
                {product.description}
              </p>

              {/* Color Selection */}
              {product.colors && product.colors.length > 0 && (
                <div className="mt-6">
                  <label className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-700">
                    Цвет: <span className="font-normal text-stone-900">{selectedColor?.name}</span>
                  </label>
                  <div className="mt-3 flex items-center gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={`group relative h-8 w-8 rounded-full transition-transform ${
                          selectedColor?.name === color.name
                            ? 'ring-2 ring-stone-900 ring-offset-2 scale-110'
                            : 'hover:scale-105'
                        }`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                        type="button"
                      >
                        <span className="sr-only">{color.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mt-6">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-700">
                      Размер:
                    </label>
                    <span className="text-xs text-stone-500 underline cursor-pointer hover:text-stone-900">
                      Таблица размеров
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[48px] h-10 px-3 rounded-md text-xs font-semibold uppercase tracking-wider transition ${
                          selectedSize === size
                            ? 'bg-stone-950 text-white shadow-sm'
                            : 'border border-stone-200 bg-white text-stone-800 hover:border-stone-400'
                        }`}
                        type="button"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Picker */}
              <div className="mt-6 flex items-center gap-4">
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-700">
                  Количество:
                </label>
                <div className="flex items-center rounded-md border border-stone-200 bg-stone-50">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-1.5 text-stone-600 hover:text-stone-950 font-medium"
                    type="button"
                  >
                    -
                  </button>
                  <span className="px-3 text-sm font-semibold text-stone-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-1.5 text-stone-600 hover:text-stone-950 font-medium"
                    type="button"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Actions & Guarantee */}
            <div className="mt-8 pt-6 border-t border-stone-100">
              <div className="flex gap-3">
                <button
                  onClick={handleAdd}
                  disabled={addedSuccess}
                  className={`flex-1 flex items-center justify-center gap-2 h-13 rounded-full text-xs font-semibold uppercase tracking-[0.25em] transition duration-300 ${
                    addedSuccess
                      ? 'bg-emerald-700 text-white'
                      : 'bg-stone-950 text-white hover:bg-stone-800 shadow-md'
                  }`}
                  type="button"
                >
                  {addedSuccess ? (
                    <>
                      <CheckIcon className="h-4 w-4" />
                      Добавлено в корзину
                    </>
                  ) : (
                    <>
                      <BagIcon className="h-4 w-4" />
                      В корзину • {product.price}
                    </>
                  )}
                </button>

                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`flex h-13 w-13 items-center justify-center rounded-full border transition ${
                    isWishlisted
                      ? 'border-rose-300 bg-rose-50 text-rose-600'
                      : 'border-stone-200 text-stone-700 hover:border-stone-400'
                  }`}
                  aria-label="В избранное"
                  type="button"
                >
                  <HeartIcon className="h-5 w-5" filled={isWishlisted} />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 text-[11px] text-stone-500">
                <div className="flex items-center gap-2">
                  <TruckIcon className="h-4 w-4 text-[#c5a880]" />
                  <span>Бесплатная доставка от 10 000 ₽</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldIcon className="h-4 w-4 text-[#c5a880]" />
                  <span>Гарантия подлинности брендa</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
