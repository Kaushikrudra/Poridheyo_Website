export type ProductCategory = 'kurta-pyjama' | 'shirts';

export type ProductSize = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface Product {
  id: string;
  name: string;
  bengaliTag: string;
  category: ProductCategory;
  price: number;
  sizes: ProductSize[];
  fabric: string;
  color: string;
  occasion: string;
  featuredWedding: boolean;
  isNewCollection?: boolean;
  description: string;
  /**
   * Optional image path for swapping in real photography later,
   * e.g. '/images/products/maroon-wedding-kurta.jpg'.
   */
  image?: string;
}

export const ALL_SIZES: ProductSize[] = ['S', 'M', 'L', 'XL', 'XXL'];

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  'kurta-pyjama': 'Kurta Pyjama',
  shirts: 'Shirts',
};

export const PRODUCTS: Product[] = [
  {
    id: 'maroon-wedding-kurta',
    name: 'Maroon Wedding Kurta',
    bengaliTag: 'বিয়ের মরসুম',
    category: 'kurta-pyjama',
    price: 3499,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fabric: 'Silk-Blend Jacquard with Fine Zari Placket',
    color: 'Deep Sindoor Maroon',
    occasion: 'Biye Bari & Evening Reception',
    featuredWedding: true,
    isNewCollection: true,
    description:
      'Regal sindoor-maroon kurta tailored in Kolkata with subtle tonal weaves, antique gold buttons, and a crisp ivory churidar pyjama.',
  },
  {
    id: 'cream-festive-kurta-pyjama',
    name: 'Cream Festive Kurta Pyjama',
    bengaliTag: 'নতুন সংগ্রহ',
    category: 'kurta-pyjama',
    price: 2699,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fabric: 'Pure Mulberry Cotton-Silk',
    color: 'Ivory Cream & Antique Gold',
    occasion: 'Durga Puja, Ashirbaad & Morning Rituals',
    featuredWedding: true,
    isNewCollection: true,
    description:
      'Breathable ivory cream kurta finished with fine golden kantha-inspired collar piping and a relaxed tapered pyjama.',
  },
  {
    id: 'cotton-embroidered-kurta-set',
    name: 'Cotton Embroidered Kurta Set',
    bengaliTag: 'ঐতিহ্য',
    category: 'kurta-pyjama',
    price: 2299,
    sizes: ['M', 'L', 'XL', 'XXL'],
    fabric: 'Handloom Bengal Taant Cotton',
    color: 'Warm Sand Cream',
    occasion: 'Festive Gatherings & Family Pujas',
    featuredWedding: true,
    description:
      'Airy Bengal cotton kurta set adorned with delicate floral thread embroidery along the neckline, paired with matching cotton pyjama.',
  },
  {
    id: 'turmeric-gold-silk-kurta-pyjama',
    name: 'Turmeric Gold Silk Kurta Pyjama',
    bengaliTag: 'বিয়ের মরসুম',
    category: 'kurta-pyjama',
    price: 3199,
    sizes: ['S', 'M', 'L', 'XL'],
    fabric: 'Artisan Tussar-Finish Silk',
    color: 'Turmeric Antique Gold',
    occasion: 'Gaye Holud & Sangeet',
    featuredWedding: true,
    description:
      'Lustrous turmeric-gold kurta crafted specially for Gaye Holud mornings, accented with hand-stitched maroon loop buttons.',
  },
  {
    id: 'jamdani-border-ivory-kurta',
    name: 'Jamdani Border Ivory Kurta',
    bengaliTag: 'কলকাতা বিশেষ',
    category: 'kurta-pyjama',
    price: 2899,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fabric: 'Fine Muslin Cotton with Jamdani Trim',
    color: 'Off-White & Maroon Border',
    occasion: 'Poila Boishakh & Cultural Evenings',
    featuredWedding: false,
    isNewCollection: true,
    description:
      'Classic Bengali silhouette with woven geometric Jamdani-inspired sleeve and placket detailing for effortless Kolkata grace.',
  },
  {
    id: 'block-print-red-shirt',
    name: 'Block Print Red Shirt',
    bengaliTag: 'নতুন সংগ্রহ',
    category: 'shirts',
    price: 1299,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fabric: '100% Combed Bengal Cotton',
    color: 'Sindoor Red & Cream Print',
    occasion: 'Smart Casual & Puja Evenings',
    featuredWedding: true,
    isNewCollection: true,
    description:
      'Hand-block inspired motif shirt in rich sindoor red, tailored for humid Kolkata afternoons with breathable natural cotton.',
  },
  {
    id: 'park-street-linen-ivory-shirt',
    name: 'Park Street Linen Ivory Shirt',
    bengaliTag: 'ফর্মাল',
    category: 'shirts',
    price: 1699,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fabric: 'Pure Cotton-Linen Blend',
    color: 'Natural Ivory Cream',
    occasion: 'Formal Workwear & Evening Dinners',
    featuredWedding: false,
    isNewCollection: true,
    description:
      'Structured yet lightweight formal shirt with mother-of-pearl style buttons and clean tailoring inspired by heritage Park Street.',
  },
  {
    id: 'terracotta-stripe-formal-shirt',
    name: 'Terracotta Stripe Formal Shirt',
    bengaliTag: 'দৈনন্দিন',
    category: 'shirts',
    price: 1099,
    sizes: ['M', 'L', 'XL', 'XXL'],
    fabric: 'Crisp Poplin Cotton',
    color: 'Cream with Maroon Pinstripe',
    occasion: 'Office & Daytime Formal',
    featuredWedding: false,
    description:
      'Sharp cream formal shirt woven with subtle maroon hairlines, offering all-day polish without losing comfort.',
  },
  {
    id: 'kantha-stitch-maroon-shirt',
    name: 'Kantha Stitch Maroon Shirt',
    bengaliTag: 'বিয়ের মরসুম',
    category: 'shirts',
    price: 1899,
    sizes: ['S', 'M', 'L', 'XL'],
    fabric: 'Textured Slub Cotton',
    color: 'Deep Maroon with Gold Stitch',
    occasion: 'Festive Semi-Formal & Cocktails',
    featuredWedding: true,
    description:
      'Deep maroon evening shirt detailed with minimal antique-gold kantha running stitch along the pocket and collar.',
  },
  {
    id: 'shantiniketan-cotton-mandarin-shirt',
    name: 'Shantiniketan Cotton Mandarin Shirt',
    bengaliTag: 'নতুন সংগ্রহ',
    category: 'shirts',
    price: 899,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fabric: 'Soft Washed Handloom Cotton',
    color: 'Warm Khadi Cream',
    occasion: 'Everyday Heritage & Adda Evenings',
    featuredWedding: false,
    description:
      'Minimalist band-collar shirt crafted in breathable khadi-feel cotton—versatile for weekday meetings or weekend adda.',
  },
];

export function formatINR(amount: number): string {
  return `Rs ${amount.toLocaleString('en-IN')}`;
}
