'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { LuxuryCursor } from '../../components/ui/LuxuryCursor';
import { BrandBadge } from '../../components/ui/BrandBadge';
import { ArrowRightIcon, TruckIcon, ShieldIcon } from '../../components/ui/Icons';
import type { FooterSection } from '../../types/home';

const navLinks = ['НОВИНКИ', 'ЖЕНСКОЕ', 'МУЖСКОЕ', 'АКСЕССУАРЫ', 'ЛУКБУК', 'КОЛЛЕКЦИИ'];

const footerLinks: FooterSection[] = [
  { title: 'Дом AURELIA', links: ['О бренде', 'Философия кроя', 'Пресса', 'Карьера'] },
  { title: 'Покупателям', links: ['Новинки', 'Каталог', 'Лукбук', 'Доставка и Оплата', 'Возврат'] },
  { title: 'Сервис', links: ['Частые вопросы', 'Индивидуальный пошив', 'Гарантия', 'Заботьтесь о вещах'] },
  { title: 'Контакты', links: ['Telegram', 'Instagram', 'WhatsApp', 'vip@aurelia.fashion'] },
];

export default function CheckoutPage() {
  return (
    <div className="relative min-h-dvh bg-[#fcfbf7] text-[#121212]">
      <LuxuryCursor />

      <Header navLinks={navLinks} />

      <main className="pt-28 pb-24 mx-auto max-w-[1560px] px-6 sm:px-10 lg:px-16">
        <BrandBadge number="I" label="EXPRESS CHECKOUT" className="mb-4" />
        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-stone-950">
          Оформление заказа
        </h1>
        <p className="mt-4 max-w-md text-xs sm:text-sm text-stone-600">
          Персональное обслуживание и доставка от дома моды AURELIA.
        </p>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form Left */}
          <div className="lg:col-span-7 bg-white border border-stone-200 p-8 space-y-6">
            <h3 className="font-serif text-xl font-semibold text-stone-950">Контактные данные</h3>
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Имя" className="border border-stone-300 p-3 text-xs outline-none focus:border-stone-950" />
              <input type="text" placeholder="Фамилия" className="border border-stone-300 p-3 text-xs outline-none focus:border-stone-950" />
            </div>
            <input type="email" placeholder="Email" className="w-full border border-stone-300 p-3 text-xs outline-none focus:border-stone-950" />
            <input type="tel" placeholder="Телефон" className="w-full border border-stone-300 p-3 text-xs outline-none focus:border-stone-950" />

            <h3 className="font-serif text-xl font-semibold text-stone-950 pt-4">Адрес доставки</h3>
            <input type="text" placeholder="Город и индекс" className="w-full border border-stone-300 p-3 text-xs outline-none focus:border-stone-950" />
            <input type="text" placeholder="Улица, дом, квартира" className="w-full border border-stone-300 p-3 text-xs outline-none focus:border-stone-950" />

            <button className="w-full bg-stone-950 text-white h-14 font-mono text-xs uppercase tracking-[0.25em] font-semibold hover:bg-stone-800 transition">
              Подтвердить заказ
            </button>
          </div>

          {/* Guarantees Right */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-stone-200 bg-white p-6 space-y-4">
              <div className="flex items-center gap-3">
                <TruckIcon className="h-5 w-5 text-[#7a5a2e]" />
                <span className="text-xs font-semibold text-stone-900">Бесплатная курьерская доставка</span>
              </div>
              <p className="text-xs text-stone-500">Доставка с примеркой перед оплатой по всей территории России.</p>

              <div className="flex items-center gap-3 pt-4 border-t border-stone-100">
                <ShieldIcon className="h-5 w-5 text-[#7a5a2e]" />
                <span className="text-xs font-semibold text-stone-900">Гарантия подлинности</span>
              </div>
              <p className="text-xs text-stone-500">Каждое изделие сопровождает оригинальный сертификат подлинности.</p>
            </div>
          </div>
        </div>
      </main>

      <Footer sections={footerLinks} />
    </div>
  );
}
