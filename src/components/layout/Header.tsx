'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { CartItem } from '../../types/home';
import { BagIcon, HeartIcon, SearchIcon, UserIcon, CloseIcon, ArrowRightIcon, TruckIcon } from '../ui/Icons';
import { ThemeToggle } from '../ui/ThemeToggle';

interface HeaderProps {
  navLinks: string[];
  cartItems?: CartItem[];
  onUpdateQuantity?: (productId: string, delta: number) => void;
  onRemoveItem?: (productId: string) => void;
  onClearCart?: () => void;
  isCartOpen?: boolean;
  setIsCartOpen?: (open: boolean) => void;
}

const navTargets: Record<string, string> = {
  НОВИНКИ: 'new-arrivals',
  ЖЕНСКОЕ: 'catalog',
  МУЖСКОЕ: 'catalog',
  АКСЕССУАРЫ: 'catalog',
  ЛУКБУК: 'lookbook',
  КОЛЛЕКЦИИ: 'catalog',
};

export function Header({
  navLinks,
  cartItems = [],
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  isCartOpen = false,
  setIsCartOpen,
}: HeaderProps) {
  const [activePanel, setActivePanel] = useState<'search' | 'profile' | 'menu' | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePanel(null);
        if (setIsCartOpen) setIsCartOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsCartOpen]);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => {
      return acc + item.product.numericPrice * item.quantity;
    }, 0);
  };

  const subtotal = calculateSubtotal();

  return (
    <>
      {/* Dynamic Header: Transparent at Top → Ultra-Sleek Frosted Glass Pill on Scroll */}
      <header className="header-bar">
        <div
          className={`header-inner ${isScrolled ? 'header-inner--scrolled' : 'header-inner--top'}`}
        >

          {/* Left: Mobile Menu Toggle & Logo */}
          <div className="flex items-center gap-3 sm:gap-14 lg:gap-20">
            {/* Mobile Hamburger Toggle */}
            <button
              aria-label="Меню"
              className="flex h-8 w-8 items-center justify-center lg:hidden text-stone-900 dark:text-white"
              onClick={() => setActivePanel((curr) => (curr === 'menu' ? null : 'menu'))}
              type="button"
            >
              {activePanel === 'menu' ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 8h16M4 16h16" />
                </svg>
              )}
            </button>

            {/* Logo */}
            <Link
              href="/"
              className="text-lg sm:text-2xl font-serif font-bold uppercase tracking-[0.32em] sm:tracking-[0.38em] text-stone-950 dark:text-white transition-opacity duration-200 hover:opacity-70"
            >
              AURELIA
            </Link>

            {/* Desktop Navigation Links */}
            <nav aria-label="Главная навигация" className="hidden items-center gap-8 lg:flex">
              {navLinks.map((link) => {
                const isNew = link === 'НОВИНКИ';

                return (
                  <a
                    key={link}
                    href={`#${navTargets[link] ?? link.toLowerCase().replace(/\s+/g, '-')}`}
                    className="group relative flex items-center gap-2 text-[14px] font-medium uppercase tracking-[0.12em] text-stone-700 dark:text-stone-300 transition-colors duration-200 hover:text-stone-950 dark:hover:text-white"
                  >
                    <span className="relative after:absolute after:bottom-[-3px] after:left-0 after:h-px after:w-0 after:bg-[#a38258] after:transition-all after:duration-300 group-hover:after:w-full">
                      {link}
                    </span>
                    {isNew && <span className="h-1.5 w-1.5 rounded-full bg-[#a38258] inline-block flex-shrink-0" />}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Right Icon Actions Bar */}
          <div className="flex items-center gap-1 sm:gap-2 text-stone-800 dark:text-stone-200">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Search */}
            <button
              aria-label="Поиск"
              className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full transition-all duration-200 hover:bg-stone-950/6 hover:text-stone-950 dark:hover:bg-white/10 dark:hover:text-white"
              onClick={() => setActivePanel((curr) => (curr === 'search' ? null : 'search'))}
              type="button"
            >
              <SearchIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </button>

            {/* Wishlist */}
            <a
              href="#new-arrivals"
              aria-label="Избранное"
              className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:bg-stone-950/6 hover:text-stone-950 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <HeartIcon className="h-[18px] w-[18px]" />
            </a>

            {/* Profile */}
            <button
              aria-label="Профиль"
              className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:bg-stone-950/6 hover:text-stone-950 dark:hover:bg-white/10 dark:hover:text-white"
              onClick={() => setActivePanel((curr) => (curr === 'profile' ? null : 'profile'))}
              type="button"
            >
              <UserIcon className="h-[18px] w-[18px]" />
            </button>

            {/* Cart Icon & Counter */}
            <button
              aria-label="Корзина"
              className="relative flex items-center gap-1 rounded-full px-2 py-1.5 sm:px-3 sm:py-2 text-stone-800 dark:text-stone-100 transition-all duration-200 hover:bg-stone-950/6 hover:text-stone-950 dark:hover:bg-white/10"
              onClick={() => setIsCartOpen?.(!isCartOpen)}
              type="button"
            >
              <BagIcon className="h-4.5 w-4.5 sm:h-[18px] sm:w-[18px]" />
              <span className="font-mono text-[11px] font-bold tracking-wide">({totalCartCount})</span>
            </button>
          </div>
        </div>

        {/* Mobile Full-screen Luxury Navigation Menu Dropdown */}
        {activePanel === 'menu' && (
          <div className="pointer-events-auto lg:hidden fixed inset-x-0 top-[60px] z-50 bg-[#0c0b09]/95 backdrop-blur-2xl border-b border-[#9c7a46]/30 p-6 text-white shadow-2xl animate-fade-down">
            <nav className="flex flex-col gap-5 py-4">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${navTargets[link] ?? link.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => setActivePanel(null)}
                  className="flex items-center justify-between font-serif text-2xl font-normal tracking-wide text-white border-b border-white/10 pb-3 hover:text-[#9c7a46] transition-colors"
                >
                  <span>{link}</span>
                  <ArrowRightIcon className="h-4 w-4 text-[#9c7a46]" />
                </a>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-stone-400 font-mono uppercase tracking-widest">
              <span>AURELIA HOUSE</span>
              <span className="text-[#9c7a46]">PARIS · MILAN</span>
            </div>
          </div>
        )}

        {/* Search Panel Dropdown */}
        {activePanel === 'search' && (
          <div className="mx-auto mt-3 flex max-w-[640px] items-center justify-between rounded-none border border-[#e8e4dc] bg-white/95 px-5 py-3 shadow-xl backdrop-blur-xl">
            <div className="flex flex-1 items-center gap-3">
              <SearchIcon className="h-4.5 w-4.5 text-stone-400" />
              <input
                autoFocus
                className="w-full bg-transparent text-sm text-stone-900 outline-none placeholder:text-stone-400 font-serif"
                placeholder="Поиск по коллекции (например, тренч, блейзер...)"
                type="text"
              />
            </div>
            <button
              className="ml-4 text-xs font-mono uppercase tracking-[0.2em] text-stone-500 hover:text-stone-950"
              onClick={() => setActivePanel(null)}
              type="button"
            >
              Закрыть
            </button>
          </div>
        )}

        {/* Profile Panel Dropdown */}
        {activePanel === 'profile' && (
          <div className="absolute right-4 top-[calc(100%+0.75rem)] z-[55] w-[240px] rounded-none border border-[#e8e4dc] bg-white/95 p-3 shadow-xl backdrop-blur-xl">
            <p className="px-3 py-2 text-[9px] font-mono uppercase tracking-[0.25em] text-[#7a5a2e]">Личный кабинет</p>
            <button className="w-full px-3 py-2 text-left text-xs font-medium text-stone-800 transition hover:bg-stone-100" type="button">
              Войти / Регистрация
            </button>
            <button className="w-full px-3 py-2 text-left text-xs font-medium text-stone-800 transition hover:bg-stone-100" type="button">
              Мои заказы
            </button>
            <button className="w-full px-3 py-2 text-left text-xs font-medium text-stone-800 transition hover:bg-stone-100" type="button">
              Список желаний
            </button>
          </div>
        )}
      </header>

      {/* Slide-over Drawer Cart */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[90]">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen?.(false)}
          />

          {/* Drawer Container */}
          <aside className="fixed right-0 top-0 z-[95] flex h-full w-full max-w-[460px] flex-col bg-white p-6 sm:p-8 shadow-2xl transition-transform border-l border-[#e8e4dc]">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-stone-100 pb-5">
              <div>
                <p className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#7a5a2e]">Ваш гардероб</p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-stone-950">Корзина ({totalCartCount})</h3>
              </div>
              <button
                className="flex h-9 w-9 items-center justify-center border border-stone-200 text-stone-600 transition hover:bg-stone-950 hover:text-white"
                onClick={() => setIsCartOpen?.(false)}
                type="button"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="mt-6 flex-1 overflow-y-auto pr-1">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center p-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-stone-100 text-stone-400">
                    <BagIcon className="h-8 w-8" />
                  </div>
                  <h4 className="mt-4 font-serif text-xl font-medium text-stone-900">Ваша корзина пуста</h4>
                  <p className="mt-2 text-xs text-stone-500 max-w-xs">
                    Исследуйте нашу новую коллекцию премиальной одежды и выберите стильные модели.
                  </p>
                  <button
                    onClick={() => setIsCartOpen?.(false)}
                    className="mt-6 rounded-none border border-stone-950 bg-stone-950 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-stone-800"
                  >
                    Перейти в каталог
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div key={`${item.product.id}-${item.selectedSize}`} className="flex gap-4 border-b border-stone-100 pb-6">
                      <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden rounded-none bg-stone-100">
                        <Image
                          src={item.product.image}
                          alt={item.product.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-serif text-base font-semibold text-stone-950">{item.product.title}</h4>
                            <button
                              onClick={() => onRemoveItem?.(item.product.id)}
                              className="text-stone-400 hover:text-rose-600 transition"
                              aria-label="Удалить товар"
                            >
                              <CloseIcon className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-1 text-xs font-medium text-stone-900">{item.product.price}</p>
                          <div className="mt-2 flex items-center gap-2 text-[11px] text-stone-500">
                            <span className="font-mono text-stone-700">Размер: {item.selectedSize}</span>
                            {item.selectedColor && (
                              <span className="flex items-center gap-1">
                                <span className="h-2.5 w-2.5 rounded-full border border-stone-300" style={{ backgroundColor: item.selectedColor.hex }} />
                                {item.selectedColor.name}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Quantity control */}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-stone-200 bg-stone-50">
                            <button
                              onClick={() => onUpdateQuantity?.(item.product.id, -1)}
                              className="px-2 py-0.5 text-xs text-stone-600 hover:text-stone-950 font-bold"
                            >
                              -
                            </button>
                            <span className="px-2 text-xs font-mono font-semibold text-stone-900">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity?.(item.product.id, 1)}
                              className="px-2 py-0.5 text-xs text-stone-600 hover:text-stone-950 font-bold"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-xs font-mono font-bold text-stone-950">
                            {(item.product.numericPrice * item.quantity).toLocaleString('ru-RU')} ₽
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Summary */}
            {cartItems.length > 0 && (
              <div className="mt-auto border-t border-stone-100 pt-6">
                <div className="mb-4 bg-stone-50 p-3 text-center text-xs text-stone-600 flex items-center justify-center gap-2">
                  <TruckIcon className="h-4 w-4 text-[#7a5a2e]" />
                  <span>До бесплатной доставки осталось <strong className="font-mono">{Math.max(0, 10000 - subtotal).toLocaleString('ru-RU')} ₽</strong></span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-stone-600">Итого:</span>
                  <span className="font-serif text-xl font-bold text-stone-950">{subtotal.toLocaleString('ru-RU')} ₽</span>
                </div>

                <button
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-none bg-stone-950 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-white hover:bg-stone-800 shadow-md transition"
                >
                  Оформить заказ
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
