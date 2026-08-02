export type ColorOption = {
  name: string;
  hex: string;
};

export type Category = {
  id: string;
  name: string;
  description: string;
  iconName: string;
  image: string;
  itemCount?: string;
};

export type Product = {
  id: string;
  title: string;
  price: string;
  numericPrice: number;
  badge?: string;
  image: string;
  hoverImage?: string;
  sizes: string[];
  colors?: ColorOption[];
  description: string;
  details?: string[];
  rating?: number;
  reviewsCount?: number;
  category?: string;
};

export type CartItem = {
  product: Product;
  selectedSize: string;
  selectedColor?: ColorOption;
  quantity: number;
};

export type CollectionItem = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag?: string;
};

export type LookbookItem = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  priceTag?: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role?: string;
  text: string;
  rating: number;
  avatar?: string;
};

export type FooterSection = {
  title: string;
  links: string[];
};
