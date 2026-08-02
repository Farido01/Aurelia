'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { LuxuryCursor } from '../../components/ui/LuxuryCursor';
import { BrandBadge } from '../../components/ui/BrandBadge';
import { ArrowRightIcon } from '../../components/ui/Icons';
import type { FooterSection } from '../../types/home';

const navLinks = ['НОВИНКИ', 'ЖЕНСКОЕ', 'МУЖСКОЕ', 'АКСЕССУАРЫ', 'ЛУКБУК', 'КОЛЛЕКЦИИ'];

const footerLinks: FooterSection[] = [
  { title: 'Дом AURELIA', links: ['О бренде', 'Философия кроя', 'Пресса', 'Карьера'] },
  { title: 'Покупателям', links: ['Новинки', 'Каталог', 'Лукбук', 'Доставка и Оплата', 'Возврат'] },
  { title: 'Сервис', links: ['Частые вопросы', 'Индивидуальный пошив', 'Гарантия', 'Заботьтесь о вещах'] },
  { title: 'Контакты', links: ['Telegram', 'Instagram', 'WhatsApp', 'vip@aurelia.fashion'] },
];

export default function CartPage() {
  return (
    <div className="relative min-h-dvh bg-[#fcfbf7] text-[#121212]">
      <LuxuryCursor />

      <Header navLinks={navLinks} />

      <main className="pt-28 pb-24 mx-auto max-w-[1560px] px-6 sm:px-10 lg:px-16">
        <BrandBadge number="I" label="SHOPPING BAG" className="mb-4" />
        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-stone-950">
          Ваш Гардероб
        </h1>
        <p className="mt-4 max-w-md text-xs sm:text-sm text-stone-600">
          Просмотр и оформление выбранных концептуальных моделей AURELIA.
        </p>

        <div className="mt-12 border border-stone-200 bg-white p-10 text-center max-w-xl mx-auto shadow-sm">
          <h3 className="font-serif text-2xl font-semibold text-stone-950">Ваша корзина пуста</h3>
          <p className="mt-3 text-xs text-stone-500">
            Исследуйте нашу новую коллекцию премиальной одежды и выберите образ.
          </p>
          <Link
            href="/catalog"
            className="mt-8 inline-flex h-12 items-center justify-center gap-3 bg-stone-950 px-8 text-xs font-semibold uppercase tracking-[0.25em] text-white hover:bg-stone-800 transition"
          >
            Перейти в каталог
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </main>

      <Footer sections={footerLinks} />
    </div>
  );
}
