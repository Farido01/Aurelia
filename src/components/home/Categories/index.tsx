import Image from 'next/image';
import type { Category } from '../../../types/home';
import { StaggerGroup, StaggerItem } from '../../motion';
import { BrandBadge } from '../../ui/BrandBadge';

interface CategoriesProps {
  categories: Category[];
}

export function Categories({ categories }: CategoriesProps) {
  return (
    <section id="catalog" className="py-20 sm:py-24 lg:py-36 relative bg-[var(--color-bg)] transition-colors duration-500">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-16">

        {/* Header */}
        <div className="mb-12 sm:mb-16 grid grid-cols-12 gap-6 items-end border-b border-[#ddd5c4] dark:border-stone-800 pb-8 sm:pb-10">
          <div className="col-span-12 lg:col-span-7">
            <BrandBadge number="II" label="КОНЦЕПТУАЛЬНЫЕ МИРЫ" className="mb-4" />
            <h2 className="font-serif text-2xl sm:text-3xl font-normal leading-tight text-stone-950 dark:text-[#f0ebe2]">
              Кураторские миры <span className="italic text-[#9c7a46]">формы и движения</span>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5 text-left lg:text-right">
            <p className="text-xs leading-relaxed text-stone-500 dark:text-[#a09990] max-w-sm lg:ml-auto">
              Четыре фундаментальные категории, созданные для безупречной сочетаемости гардероба.
            </p>
          </div>
        </div>

        {/* Asymmetric Magazine Grid */}
        <StaggerGroup className="grid grid-cols-12 gap-6 sm:gap-5 lg:gap-6 items-stretch">

          {/* Tile 1: Wide Banner (Outerwear) */}
          <StaggerItem
            hover="lift"
            className="group relative aurelia-image-frame aurelia-image-frame-dark col-span-12 lg:col-span-8 aspect-[4/3] sm:aspect-[21/9] lg:aspect-auto lg:h-[440px] overflow-hidden bg-stone-900 shadow-lg"
          >
            <Image
              src={categories[0].image}
              alt={categories[0].name}
              fill
              sizes="(min-width: 1024px) 66vw, 100vw"
              className="object-cover opacity-85 transition duration-1000 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            
            {/* Signature Top-Right Corner Pin */}
            <div className="absolute top-5 right-5 sm:top-6 sm:right-6 z-20">
              <span className="font-mono text-[8.5px] sm:text-[9px] uppercase tracking-[0.3em] text-[#9c7a46] bg-black/60 backdrop-blur-md px-3 py-1 border border-[#9c7a46]/30">
                A · 01
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 z-20 text-white max-w-lg">
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                {categories[0].name}
              </h3>
              <p className="mt-2 text-xs text-stone-300 leading-relaxed">
                {categories[0].description}
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="h-px w-8 bg-[#9c7a46]" />
                <span className="w-1 h-1 rounded-full bg-[#9c7a46]" />
              </div>
            </div>
          </StaggerItem>

          {/* Tile 2: Vertical Column (Tailoring) */}
          <StaggerItem
            hover="lift"
            className="group relative aurelia-image-frame aurelia-image-frame-dark col-span-12 sm:col-span-6 lg:col-span-4 aspect-[4/5] sm:aspect-[3/4] lg:aspect-auto lg:h-[440px] overflow-hidden bg-stone-900 shadow-lg"
          >
            <Image
              src={categories[1].image}
              alt={categories[1].name}
              fill
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-cover opacity-85 transition duration-1000 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            
            {/* Signature Top-Right Corner Pin */}
            <div className="absolute top-5 right-5 sm:top-6 sm:right-6 z-20">
              <span className="font-mono text-[8.5px] sm:text-[9px] uppercase tracking-[0.3em] text-[#9c7a46] bg-black/60 backdrop-blur-md px-3 py-1 border border-[#9c7a46]/30">
                A · 02
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 z-20 text-white">
              <h3 className="font-serif text-2xl font-normal text-white">
                {categories[1].name}
              </h3>
              <p className="mt-2 text-xs text-stone-300 leading-relaxed">
                {categories[1].description}
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="h-px w-8 bg-[#9c7a46]" />
                <span className="w-1 h-1 rounded-full bg-[#9c7a46]" />
              </div>
            </div>
          </StaggerItem>

          {/* Tile 3: Square Block (Seasonless) */}
          <StaggerItem
            hover="lift"
            className="group relative aurelia-image-frame aurelia-image-frame-dark col-span-12 sm:col-span-6 lg:col-span-5 aspect-[4/3] sm:h-[320px] lg:h-[360px] overflow-hidden bg-stone-900 shadow-lg"
          >
            <Image
              src={categories[2].image}
              alt={categories[2].name}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover opacity-85 transition duration-1000 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            
            {/* Signature Top-Right Corner Pin */}
            <div className="absolute top-5 right-5 sm:top-6 sm:right-6 z-20">
              <span className="font-mono text-[8.5px] sm:text-[9px] uppercase tracking-[0.3em] text-[#9c7a46] bg-black/60 backdrop-blur-md px-3 py-1 border border-[#9c7a46]/30">
                A · 03
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 z-20 text-white">
              <h3 className="font-serif text-2xl font-normal text-white">
                {categories[2].name}
              </h3>
              <p className="mt-2 text-xs text-stone-300 leading-relaxed">
                {categories[2].description}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <div className="h-px w-8 bg-[#9c7a46]" />
                <span className="w-1 h-1 rounded-full bg-[#9c7a46]" />
              </div>
            </div>
          </StaggerItem>

          {/* Tile 4: Horizontal Medium Banner (Accessories) */}
          <StaggerItem
            hover="lift"
            className="group relative aurelia-image-frame aurelia-image-frame-dark col-span-12 lg:col-span-7 aspect-[4/3] sm:h-[320px] lg:h-[360px] overflow-hidden bg-stone-900 shadow-lg"
          >
            <Image
              src={categories[3].image}
              alt={categories[3].name}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover opacity-85 transition duration-1000 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            
            {/* Signature Top-Right Corner Pin */}
            <div className="absolute top-5 right-5 sm:top-6 sm:right-6 z-20">
              <span className="font-mono text-[8.5px] sm:text-[9px] uppercase tracking-[0.3em] text-[#9c7a46] bg-black/60 backdrop-blur-md px-3 py-1 border border-[#9c7a46]/30">
                A · 04
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 z-20 text-white">
              <h3 className="font-serif text-2xl font-normal text-white">
                {categories[3].name}
              </h3>
              <p className="mt-2 text-xs text-stone-300 leading-relaxed max-w-sm">
                {categories[3].description}
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="h-px w-8 bg-[#9c7a46]" />
                <span className="w-1 h-1 rounded-full bg-[#9c7a46]" />
              </div>
            </div>
          </StaggerItem>

        </StaggerGroup>
      </div>
    </section>
  );
}
