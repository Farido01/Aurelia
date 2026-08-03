import Image from 'next/image';
import type { LookbookItem } from '../../../types/home';
import { Magnetic, Reveal, StaggerGroup, StaggerItem } from '../../motion';
import { ArrowRightIcon } from '../../ui/Icons';

interface LookbookProps {
  items: LookbookItem[];
}

export function Lookbook({ items }: LookbookProps) {
  return (
    <section id="lookbook" className="py-20 sm:py-28 lg:py-40 bg-[#0c0b09] text-white relative overflow-hidden">
      {/* Ambient warm glow */}
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-[700px] w-[700px]"
        style={{
          background: 'radial-gradient(circle, rgba(156,122,70,0.10) 0%, transparent 65%)',
          filter: 'blur(60px)',
        }}
      />
      {/* Subtle top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#9c7a46]/40 to-transparent" />

      <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-16">
        <div className="grid gap-12 sm:gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">

          {/* Main feature image with AURELIA Dark Inset Frame */}
          <Reveal mode="fade" className="group relative aurelia-image-frame aurelia-image-frame-dark min-h-[500px] sm:min-h-[600px] lg:min-h-[700px] overflow-hidden shadow-2xl">
            <Image
              src={items[0].image}
              alt={items[0].title}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover object-center transition duration-1200 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent z-10" />

            {/* Bottom content */}
            <div className="absolute bottom-8 left-8 right-8 sm:bottom-10 sm:left-10 sm:right-10 z-20 text-white">
              <div className="flex items-center gap-3 mb-4 sm:mb-5">
                <div className="h-px w-6 bg-[#9c7a46]" />
                <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-[#9c7a46]">
                  AURELIA LOOKBOOK 01 · 2026
                </span>
              </div>
              <h3 className="font-serif text-2xl sm:text-4xl font-normal leading-[1.05] text-white max-w-md">
                Архитектура силуэта и поэзия материалов.
              </h3>
            </div>
          </Reveal>

          {/* Right narrative */}
          <Reveal className="flex flex-col justify-center lg:pl-4">
            {/* Label */}
            <div className="flex items-center gap-4 mb-6 sm:mb-8">
              <div className="flex items-center justify-center w-5 h-5 rounded-full border border-[#9c7a46]/50 bg-[#9c7a46]/10 text-[#9c7a46] font-serif text-[10px] font-bold italic tracking-tighter">
                A
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.38em] text-[#9c7a46]">
                ВИЗУАЛЬНАЯ ИСТОРИЯ
              </span>
            </div>

            <h2
              className="font-serif font-normal leading-[1.06] text-white"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3.2rem)' }}
            >
              Кинематографичный взгляд на <span className="italic text-[#9c7a46]">повседневную роскошь.</span>
            </h2>

            <p className="mt-6 sm:mt-7 text-xs sm:text-sm leading-[1.85] text-stone-400 max-w-md">
              Редакторское решение, сформированное безупречными фактурами, выверенными пропорциями и сдержанной благородной палитрой.
            </p>

            {/* Sub-images */}
            <StaggerGroup className="mt-8 sm:mt-10 grid gap-4 sm:grid-cols-2">
              {items.slice(1).map((item) => (
                <StaggerItem
                  key={item.title}
                  hover="lift"
                  className="group overflow-hidden bg-stone-900/60 border border-white/8 transition-all duration-500 hover:border-[#9c7a46]/40"
                >
                  <div className="relative h-44 overflow-hidden bg-stone-900 aurelia-image-frame aurelia-image-frame-dark">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 20vw, 100vw"
                      className="object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-[8px] uppercase tracking-[0.3em] text-[#9c7a46] mb-1">{item.subtitle}</p>
                    <h3 className="font-serif text-base font-normal text-white">{item.title}</h3>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <div className="mt-8 sm:mt-10">
              <Magnetic className="inline-flex w-full sm:w-auto">
                <a
                  href="#catalog"
                  className="group inline-flex h-14 w-full sm:w-auto items-center justify-center gap-3 border border-[#9c7a46]/60 bg-transparent px-8 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9c7a46] transition-all duration-300 hover:bg-[#9c7a46] hover:text-white hover:border-[#9c7a46]"
                >
                  Исследовать коллекцию
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
