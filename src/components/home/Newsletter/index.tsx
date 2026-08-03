'use client';

import React, { useState } from 'react';
import { Magnetic, Reveal } from '../../motion';
import { CheckIcon, ArrowRightIcon } from '../../ui/Icons';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <section className="py-4 sm:py-6 lg:py-8 bg-[var(--color-bg)] transition-colors duration-500">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-10 lg:px-16">
        <Reveal className="relative overflow-hidden bg-[#0c0b09] border border-[#9c7a46]/35 shadow-2xl px-4 py-8 text-white sm:px-16 sm:py-28">
          {/* Subtle warm radial glow — top-left */}
          <div
            className="pointer-events-none absolute left-0 top-0 h-[500px] w-[500px]"
            style={{
              background: 'radial-gradient(circle at 0% 0%, rgba(156,122,70,0.10) 0%, transparent 65%)',
            }}
          />
          {/* Accent line — top */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#9c7a46]/50 to-transparent" />

          <div className="relative z-10 mx-auto max-w-4xl">
            <div className="grid gap-6 sm:gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                {/* Label */}
                <div className="inline-flex items-center gap-2 sm:gap-3 mb-3 sm:mb-5">
                  <div className="h-px w-4 sm:w-6 bg-[#9c7a46]" />
                  <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.25em] sm:tracking-[0.35em] text-[#9c7a46]">
                    Приватный клуб AURELIA
                  </span>
                </div>

                <h2 className="font-serif text-xl font-normal leading-tight text-white sm:text-[2.8rem]">
                  Первыми узнавайте<br />о закрытых релизах
                </h2>
                <p className="mt-2 sm:mt-5 text-xs sm:text-sm leading-relaxed text-stone-400 max-w-md">
                  Получайте приглашения на презентации новых коллекций, персональные предложения и закрытые предзаказы.
                </p>
              </div>

              <div className="lg:col-span-5">
                <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:gap-3">
                  <input
                    id="newsletter-email"
                    aria-label="Ваш Email для закрытого клуба"
                    autoComplete="email"
                    placeholder="Ваш e-mail"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-white/15 bg-white/6 px-4 py-3 sm:px-5 sm:py-4 text-xs text-white outline-none placeholder:text-stone-500 focus:border-[#9c7a46]/60 transition-colors duration-200"
                    style={{ borderRadius: 0 }}
                  />
                  <Magnetic className="inline-flex w-full">
                    <button
                      type="submit"
                      disabled={subscribed}
                      className="inline-flex w-full items-center justify-center gap-2 bg-[#9c7a46] px-4 py-3 sm:px-6 sm:py-4 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-white transition-all duration-300 hover:bg-[#7a5c30] disabled:bg-[#9c7a46]/60"
                      style={{ borderRadius: 0 }}
                    >
                      {subscribed ? (
                        <>
                          <CheckIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                          Подписаны
                        </>
                      ) : (
                        <>
                          Подписаться
                          <ArrowRightIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </>
                      )}
                    </button>
                  </Magnetic>
                </form>
                <p className="mt-2 sm:mt-4 text-[9px] sm:text-[10px] text-stone-600 leading-relaxed">
                  Мы уважаем вашу конфиденциальность. Отписаться можно в любой момент.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
