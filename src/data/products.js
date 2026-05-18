import { slugify } from '../utils/format'

const palette = {
  black: '#111111',
  navy: '#24344D',
  olive: '#586250',
  clay: '#B66A48',
  blue: '#718AA6',
  blush: '#D8A7A6',
  sage: '#698574',
  tan: '#C7B79B',
  wine: '#853C4A',
  stone: '#DCD8D1',
}

const source = [
  ['T-shirt with Tape Details', 120, null, 4.5, 'new-arrivals', 'T-Shirts', 'Black', 'tee', palette.black],
  ['Skinny Fit Jeans', 240, 260, 3.5, 'new-arrivals', 'Jeans', 'Navy', 'jeans', palette.navy],
  ['Checkered Shirt', 180, null, 4.5, 'new-arrivals', 'Shirts', 'Red', 'shirt-check', palette.wine],
  ['Sleeve Striped T-shirt', 130, 160, 4.5, 'new-arrivals', 'T-Shirts', 'Orange', 'tee-stripe', palette.clay],
  ['Vertical Striped Shirt', 212, 232, 5, 'top-selling', 'Shirts', 'Green', 'shirt-stripe', palette.sage],
  ['Courage Graphic T-shirt', 145, null, 4, 'top-selling', 'T-Shirts', 'White', 'tee-graphic', palette.stone],
  ['Loose Fit Bermuda Shorts', 80, null, 3, 'top-selling', 'Shorts', 'Beige', 'shorts', palette.tan],
  ['Faded Skinny Jeans', 210, null, 4.5, 'top-selling', 'Jeans', 'Blue', 'jeans', palette.blue],
  ['One Life Graphic T-shirt', 260, 300, 4.5, 'on-sale', 'T-Shirts', 'Olive', 'tee-graphic', palette.olive],
  ['Polo with Contrast Trims', 242, null, 4, 'on-sale', 'Polos', 'Blush', 'polo', palette.blush],
  ['Gradient Graphic T-shirt', 145, null, 3.5, 'casual', 'T-Shirts', 'Grey', 'tee-graphic', '#BFC4C9'],
  ['Polo with Tipping Details', 180, null, 4.5, 'formal', 'Polos', 'Black', 'polo', palette.black],
  ['Black Striped T-shirt', 120, 150, 5, 'party', 'T-Shirts', 'Black', 'tee-stripe', palette.black],
  ['Relaxed Linen Overshirt', 188, null, 4.5, 'formal', 'Shirts', 'Tan', 'shirt-stripe', '#C0A98B'],
  ['Training Performance Tee', 98, null, 4, 'gym', 'T-Shirts', 'Blue', 'tee', '#4A76A8'],
  ['Classic Chino Shorts', 96, null, 4.5, 'casual', 'Shorts', 'Stone', 'shorts', '#C9BFAE'],
]

const productImages = [
  '/shopco-assets/1.3d5880e6.png',
  '/shopco-assets/2.a785d1b6.png',
  '/shopco-assets/3.92b81dd6.png',
  '/shopco-assets/4.9f20bf76.png',
  '/shopco-assets/1.b89d8bd3.png',
  '/shopco-assets/2.37daa510.png',
  '/shopco-assets/3.993ef892.png',
  '/shopco-assets/4.ecf2e2ac.png',
]

export const products = source.map(([name, price, oldPrice, rating, collection, category, color, art, colorHex], index) => ({
  id: index + 1,
  slug: slugify(name),
  name,
  price,
  oldPrice,
  discount: oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0,
  rating,
  reviews: 120 + index * 17,
  collection,
  category,
  color,
  art,
  colorHex,
  image: productImages[index % productImages.length],
  sizes: ['Small', 'Medium', 'Large', 'X-Large'],
  description:
    'A meticulously crafted piece designed to bring out your individuality with premium fabrics, precise proportions, and the clean SHOP.CO silhouette from the original ecommerce template.',
  details: [
    'Premium cotton blend with a soft structured handfeel',
    'Designed for daily wear with a relaxed contemporary fit',
    'Machine washable and finished with durable stitching',
  ],
}))

export const categories = ['T-Shirts', 'Shirts', 'Polos', 'Jeans', 'Shorts']

export const colors = ['Black', 'Navy', 'Green', 'Orange', 'Blue', 'White', 'Beige', 'Tan', 'Grey']

export const heroStats = [
  ['200+', 'International Brands'],
  ['2,000+', 'High-Quality Products'],
  ['30,000+', 'Happy Customers'],
]

export const brandNames = ['VERSACE', 'ZARA', 'GUCCI', 'PRADA', 'Calvin Klein']

export const brandAssets = [
  { name: 'VERSACE', src: '/shopco-assets/versace.2c6a8d9a.svg' },
  { name: 'ZARA', src: '/shopco-assets/zara.ce75123b.svg' },
  { name: 'GUCCI', src: '/shopco-assets/gucci.da412755.svg' },
  { name: 'PRADA', src: '/shopco-assets/prada.95e6ce98.svg' },
  { name: 'Calvin Klein', src: '/shopco-assets/calvin-klein.d5be108f.svg' },
]

export const reviews = [
  {
    name: 'Sarah M.',
    text: "I'm blown away by the quality and style of the clothes I received from SHOP.CO. Every piece feels considered, sharp, and easy to wear.",
  },
  {
    name: 'Alex K.',
    text: 'Finding clothes that align with my personal style used to be a challenge until I discovered this store. The range is truly remarkable.',
  },
  {
    name: 'James L.',
    text: "As someone who's always looking for unique pieces, I'm thrilled with the selection. The fits are fresh without feeling overdesigned.",
  },
]
