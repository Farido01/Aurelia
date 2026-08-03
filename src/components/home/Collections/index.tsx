import Image from 'next/image';
import type { CollectionItem } from '../../../types/home';
import { StaggerGroup, StaggerItem } from '../../motion';
import { BrandBadge } from '../../ui/BrandBadge';

interface CollectionsProps {
  items: CollectionItem[];
}

export function Collections({ items }: CollectionsProps) {
  return (
    <section className="py-12 sm:py-24 lg:py-36 bg-[var(--color-bg)] transition-colors duration-500">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-10 lg:px-16">

        {/* Header */}
        <div className="mb-8 sm:mb-16 flex flex-col gap-3 sm:gap-5 lg:flex-row lg:items-end lg:justify-between border-b border-[#ddd5c4] dark:border-stone-800 pb-6 sm:pb-10">
          <div>
            <BrandBadge number="IV" label="ЛИНИИ КАПСУЛ" className="mb-2 sm:mb-5" />
            <h2 className="font-serif text-xl sm:text-4xl font-normal leading-tight text-stone-950 dark:text-[#f0ebe2]">
              Капсульные коллекции<br className="hidden lg:block" /> <span className="italic text-[#9c7a46]">для современной жизни</span>
            </h2>
          </div>
          <p className="max-w-md text-[11px] sm:text-xs leading-relaxed text-stone-500 dark:text-[#a09990] lg:text-right">
            Созданы для безупречной сочетаемости предметов гардероба — от деловых встреч до загородных путешествий.
          </p>
        </div>

        {/* 2 columns on mobile */}
        <StaggerGroup className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6">
          {items.map((item, index) => (
            <StaggerItem
              key={item.title}
              as="article"
              hover="lift"
              className="group col-span-1 overflow-hidden bg-[var(--color-surface)] dark:bg-[#14120e] border border-[#ddd5c4]/60 dark:border-[#9c7a46]/25 aurelia-card-shadow transition-all duration-500 hover:border-[#9c7a46]/40 flex flex-col justify-between"
            >
              {/* Photo Frame with AURELIA Hairline Inset */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-900/10 dark:bg-stone-900 aurelia-image-frame">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition duration-800 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Signature Top-Right Capsule Tag */}
                <div className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 z-20">
                  <span className="font-mono text-[7.5px] sm:text-[8.5px] uppercase tracking-[0.2em] sm:tracking-[0.25em] text-stone-900 dark:text-[#f0ebe2] bg-white/95 dark:bg-[#1c1a16]/90 px-2 py-0.5 sm:px-2.5 sm:py-1 border border-[#9c7a46]/30 backdrop-blur shadow-sm">
                    CAPSULE 0{index + 1}
                  </span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/15">
                  <div className="border border-white/70 px-3 py-1.5 sm:px-5 sm:py-2.5 bg-black/40 backdrop-blur-sm">
                    <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-white">
                      Исследовать
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-3 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-[7.5px] sm:text-[8.5px] uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#9c7a46] mb-1 sm:mb-3">{item.subtitle}</p>
                  <h3 className="font-serif text-xs sm:text-xl font-normal text-stone-950 dark:text-[#f0ebe2] group-hover:text-[#9c7a46] transition-colors duration-300 line-clamp-1 sm:line-clamp-none">
                    {item.title}
                  </h3>
                  <p className="mt-1 sm:mt-3 text-[10.5px] sm:text-xs leading-relaxed text-stone-500 dark:text-[#a09990] line-clamp-2">{item.description}</p>
                </div>

                <div className="mt-3 sm:mt-5 flex items-center justify-between pt-2 sm:pt-4 border-t border-[#ddd5c4]/70 dark:border-stone-800">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <div
                      className="h-px bg-[#9c7a46] transition-all duration-500 group-hover:w-8"
                      style={{ width: '12px' }}
                    />
                    <span className="w-1 h-1 rounded-full bg-[#9c7a46]" />
                  </div>
                  <span className="font-mono text-[7.5px] sm:text-[8.5px] uppercase tracking-[0.2em] sm:tracking-[0.25em] text-stone-400 dark:text-[#a09990] group-hover:text-[#9c7a46] transition-colors">
                    AURELIA
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
