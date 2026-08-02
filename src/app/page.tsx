'use client';

import { useState } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/home/Hero';
import { Categories } from '../components/home/Categories';
import { FeaturedProducts } from '../components/home/FeaturedProducts';
import { HotspotCanvas } from '../components/home/HotspotCanvas';
import { Collections } from '../components/home/Collections';
import { Lookbook } from '../components/home/Lookbook';
import { Brands } from '../components/home/Brands';
import { EditorialBanner } from '../components/home/EditorialBanner';
import { PressSection } from '../components/home/PressSection';
import { Newsletter } from '../components/home/Newsletter';
import { QuickViewModal } from '../components/ui/QuickViewModal';
import { LuxuryCursor } from '../components/ui/LuxuryCursor';
import { Preloader } from '../components/ui/Preloader';
import { homeImages } from '../lib/homeImages';
import type {
  Category,
  Product,
  CollectionItem,
  LookbookItem,
  FooterSection,
  CartItem,
  ColorOption,
} from '../types/home';

const navLinks = ['НОВИНКИ', 'ЖЕНСКОЕ', 'МУЖСКОЕ', 'АКСЕССУАРЫ', 'ЛУКБУК', 'КОЛЛЕКЦИИ'];

const categories: Category[] = [
  {
    id: 'outerwear',
    name: 'Верхняя одежда',
    description: 'Пальто архитектурного кроя и концептуальные куртки.',
    iconName: 'jacket',
    image: homeImages.outerwear,
  },
  {
    id: 'tailoring',
    name: 'Костюмы и Блейзеры',
    description: 'Безупречный тейлоринг с выверенными пропорциями.',
    iconName: 'suit',
    image: homeImages.tailoring,
  },
  {
    id: 'seasonless',
    name: 'Базовый гардероб',
    description: 'Модели вне времени для каждого сезона и путешествий.',
    iconName: 'star',
    image: homeImages.seasonless,
  },
  {
    id: 'accessories',
    name: 'Аксессуары',
    description: 'Кожаные сумки и изделия ремесленной работы.',
    iconName: 'bag',
    image: homeImages.accessories,
  },
];

const featuredProducts: Product[] = [
  {
    id: 'prod-1',
    title: 'Двубортный тренч Aurelia',
    price: '28 500 ₽',
    numericPrice: 28500,
    badge: 'Новинка',
    image: homeImages.trench,
    hoverImage: homeImages.trenchAlt,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Песочный', hex: '#d4a373' },
      { name: 'Обсидиан', hex: '#1c1b18' },
      { name: 'Слоновая кость', hex: '#f4efe6' },
    ],
    description: 'Структурированное пальто из премиальной шерсти с шелковистой подкладкой. Создает эффектный геометричный силуэт.',
    category: 'Верхняя одежда',
  },
  {
    id: 'prod-2',
    title: 'Архитектурный Блейзер',
    price: '24 900 ₽',
    numericPrice: 24900,
    badge: 'Выбор стилиста',
    image: homeImages.blazer,
    hoverImage: homeImages.blazerAlt,
    sizes: ['46', '48', '50', '52'],
    colors: [
      { name: 'Глубокий чёрный', hex: '#0f0f0f' },
      { name: 'Темно-серый', hex: '#4a4947' },
    ],
    description: 'Современный прочтение классического жакета с акцентной линией плеч и изысканными пуговицами из рога.',
    category: 'Тейлоринг',
  },
  {
    id: 'prod-3',
    title: 'Кожаный Tote Sculpted',
    price: '19 200 ₽',
    numericPrice: 19200,
    badge: 'Лимитировано',
    image: homeImages.tote,
    hoverImage: homeImages.toteAlt,
    sizes: ['One Size'],
    colors: [
      { name: 'Шоколад', hex: '#3d281d' },
      { name: 'Карамель', hex: '#a86a3d' },
    ],
    description: 'Сумка из гладкой итальянской кожи ручной выделки с лаконичной металлической фурнитурой матового тона.',
    category: 'Аксессуары',
  },
];

const collections: CollectionItem[] = [
  {
    id: 'col-1',
    title: 'Минимализм',
    subtitle: 'Чистые линии',
    description: 'Лаконичный гардероб, построенный на идеальных пропорциях и тактильных тканях.',
    image: homeImages.minimal,
  },
  {
    id: 'col-2',
    title: 'Деловой силуэт',
    subtitle: 'Строгий настроение',
    description: 'Концептуальные костюмы для переговоров, встреч и вечерних мероприятий.',
    image: homeImages.office,
  },
  {
    id: 'col-3',
    title: 'Travel & City',
    subtitle: 'Легкие слои',
    description: 'Воздушные дышащие ткани для комфортных перелетов и прогулок по мегаполису.',
    image: homeImages.travel,
  },
  {
    id: 'col-4',
    title: 'Зимняя капсула',
    subtitle: 'Объем и тепло',
    description: 'Альпака, кашемир и структурированный шерстяной трикотаж.',
    image: homeImages.winter,
  },
];

const lookbookItems: LookbookItem[] = [
  {
    id: 'lb-1',
    title: 'Форма и намерение',
    subtitle: 'Объем вне времени',
    description: 'Визуальная поэма о движении ткани, свете и непринужденной грации.',
    image: homeImages.lookbookLead,
  },
  {
    id: 'lb-2',
    title: 'Четкий силуэт',
    subtitle: 'Детали кроя',
    description: 'Выверенные линии для каждого момента, который хочется сохранить в памяти.',
    image: homeImages.lookbookSharp,
  },
  {
    id: 'lb-3',
    title: 'Мягкая структура',
    subtitle: 'Уверенность и спокойствие',
    description: 'Лукбук, построенный вокруг искусства многослойного одевания.',
    image: homeImages.lookbookSoft,
  },
];

const brandLogos = ['AURA', 'MARCEL', 'NOVA', 'SILVA', 'ERIN', 'KEEN'];

const footerLinks: FooterSection[] = [
  { title: 'Дом AURELIA', links: ['О бренде', 'Философия кроя', 'Пресса', 'Карьера'] },
  { title: 'Покупателям', links: ['Новинки', 'Каталог', 'Лукбук', 'Доставка и Оплата', 'Возврат'] },
  { title: 'Сервис', links: ['Частые вопросы', 'Индивидуальный пошив', 'Гарантия', 'Заботьтесь о вещах'] },
  { title: 'Контакты', links: ['Telegram', 'Instagram', 'WhatsApp', 'vip@aurelia.fashion'] },
];

export default function HomePage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const handleAddToCart = (
    product: Product,
    selectedSize: string,
    selectedColor?: ColorOption,
    quantity = 1
  ) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === selectedSize
      );

      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [...prevItems, { product, selectedSize, selectedColor, quantity }];
    });

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-[var(--color-bg)] text-[var(--color-text)]">
      {/* Brand Intro Preloader */}
      <Preloader />

      {/* Luxury Lens Cursor */}
      <LuxuryCursor />

      {/* Header */}
      <Header
        navLinks={navLinks}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
      />

      <main className="w-full">
        {/* Scene 1: Full-bleed Editorial Hero */}
        <Hero />

        {/* Scene 2: Asymmetric Architectural Categories */}
        <Categories categories={categories} />

        {/* Scene 3: Editorial Masonry Products Grid */}
        <FeaturedProducts
          products={featuredProducts}
          onQuickView={(prod) => setQuickViewProduct(prod)}
        />

        {/* Scene 4: Interactive Runway Canvas */}
        <HotspotCanvas
          onQuickView={(prod) => setQuickViewProduct(prod)}
          onAddToCart={(prod, size) => handleAddToCart(prod, size)}
        />

        {/* Scene 5: Cinematic Lookbook */}
        <Lookbook items={lookbookItems} />

        {/* Scene 6: Capsule Collections */}
        <Collections items={collections} />

        {/* Scene 7: Brand Alliance Marquee */}
        <Brands logos={brandLogos} />

        {/* Scene 8: Editorial Story Banner */}
        <EditorialBanner />

        {/* Scene 9: VOGUE & GQ Press Validation */}
        <PressSection />

        {/* Scene 10: Private Membership Newsletter */}
        <Newsletter />
      </main>

      <Footer sections={footerLinks} />

      {/* Quick View Interactive Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
