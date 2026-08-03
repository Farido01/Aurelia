import type { FooterSection } from '../../types/home';

interface FooterProps {
  sections: FooterSection[];
}

export function Footer({ sections }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-stone-800/60 bg-[#0c0b09] px-6 pt-16 pb-12 text-stone-400 sm:px-10 lg:px-16">

      {/* Main Grid Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] gap-10 sm:gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
        {/* Brand Column */}
        <div className="sm:col-span-2 lg:col-span-2">
          <a href="/" className="text-2xl font-serif font-bold uppercase tracking-[0.4em] text-white">
            AURELIA
          </a>
          <p className="mt-5 max-w-sm text-xs leading-relaxed text-stone-500">
            Премиальный концептуальный дом моды. Выверенные силуэты, натуральные ткани и эстетика вне времени.
          </p>
          <div className="mt-7 flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9c7a46]">
            <span>Москва</span>
            <span className="text-stone-700">·</span>
            <span>Париж</span>
            <span className="text-stone-700">·</span>
            <span>Милан</span>
          </div>
        </div>

        {/* Footer Links */}
        {sections.map((section) => (
          <div key={section.title}>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/70">{section.title}</h3>
            <ul className="mt-5 space-y-3 text-xs">
              {section.links.map((link) => (
                <li key={link}>
                  <a href="#" className="transition duration-200 hover:text-white hover:text-[#9c7a46]">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Subtle Central Watermark AURELIA (Positioned safely above bottom bar) */}
      <div
        className="pointer-events-none relative my-10 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="select-none font-serif font-bold uppercase leading-none text-white/5"
          style={{
            fontSize: 'clamp(3.5rem, 14vw, 11rem)',
            letterSpacing: '0.15em',
          }}
        >
          AURELIA
        </span>
      </div>

      {/* Bottom Bar — Positioned cleanly at the very bottom below watermark */}
      <div className="relative z-10 mx-auto border-t border-stone-800/60 pt-6 text-[10px] text-stone-500 max-w-[1600px] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 AURELIA Fashion House. Все права защищены.</p>
        <div className="flex flex-wrap gap-6 text-stone-500">
          <a href="#" className="transition hover:text-stone-300">Политика конфиденциальности</a>
          <a href="#" className="transition hover:text-stone-300">Условия сервиса</a>
          <a href="#" className="transition hover:text-stone-300">Оферта</a>
        </div>
      </div>

    </footer>
  );
}
