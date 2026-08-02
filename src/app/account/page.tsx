'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { LuxuryCursor } from '../../components/ui/LuxuryCursor';
import { BrandBadge } from '../../components/ui/BrandBadge';
import type { FooterSection } from '../../types/home';

const navLinks = ['НОВИНКИ', 'ЖЕНСКОЕ', 'МУЖСКОЕ', 'АКСЕССУАРЫ', 'ЛУКБУК', 'КОЛЛЕКЦИИ'];

const footerLinks: FooterSection[] = [
  { title: 'Дом AURELIA', links: ['О бренде', 'Философия кроя', 'Пресса', 'Карьера'] },
  { title: 'Покупателям', links: ['Новинки', 'Каталог', 'Лукбук', 'Доставка и Оплата', 'Возврат'] },
  { title: 'Сервис', links: ['Частые вопросы', 'Индивидуальный пошив', 'Гарантия', 'Заботьтесь о вещах'] },
  { title: 'Контакты', links: ['Telegram', 'Instagram', 'WhatsApp', 'vip@aurelia.fashion'] },
];

export default function AccountPage() {
  return (
    <div className="relative min-h-dvh bg-[#fcfbf7] text-[#121212]">
      <LuxuryCursor />

      <Header navLinks={navLinks} />

      <main className="pt-28 pb-24 mx-auto max-w-[1560px] px-6 sm:px-10 lg:px-16">
        <BrandBadge number="I" label="CLIENT CLUB" className="mb-4" />
        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-stone-950">
          Личный кабинет
        </h1>
        <p className="mt-4 max-w-md text-xs sm:text-sm text-stone-600">
          Управление заказами и закрытым клубом привилегий AURELIA.
        </p>

        <div className="mt-12 max-w-md border border-stone-200 bg-white p-8 space-y-4 shadow-sm">
          <h3 className="font-serif text-xl font-semibold text-stone-950">Вход в закрытый клуб</h3>
          <input type="email" placeholder="Ваш Email" className="w-full border border-stone-300 p-3 text-xs outline-none focus:border-stone-950" />
          <input type="password" placeholder="Пароль" className="w-full border border-stone-300 p-3 text-xs outline-none focus:border-stone-950" />
          <button className="w-full bg-stone-950 text-white h-12 font-mono text-xs uppercase tracking-[0.25em] font-semibold hover:bg-stone-800 transition">
            Войти
          </button>
        </div>
      </main>

      <Footer sections={footerLinks} />
    </div>
  );
}
