// Local product catalog (prices in PKR). Images are Unsplash placeholders.
export const categories = [
  { slug: 'clothing', name: 'Clothing' },
  { slug: 'perfumes', name: 'Perfumes' },
  { slug: 'watches', name: 'Watches' },
  { slug: 'heels', name: 'Heels' },
];

export const products = [
  { id: 1, category: 'clothing', name: 'Ivory Linen Shirt Dress', slug: 'ivory-linen-shirt-dress', description: 'A breezy knee-length shirt dress in soft ivory linen with a tie waist and mother-of-pearl buttons.', price: 6490, stock: 20, image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800' },
  { id: 2, category: 'clothing', name: 'Beige Cashmere-Blend Cardigan', slug: 'beige-cashmere-blend-cardigan', description: 'Lightweight knit cardigan in warm beige, perfect over dresses or layered with a tee.', price: 7890, stock: 15, image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800' },
  { id: 3, category: 'clothing', name: 'Dark Brown Wide-Leg Trousers', slug: 'dark-brown-wide-leg-trousers', description: 'High-waisted wide-leg trousers with a fluid drape and a flattering silhouette.', price: 5290, stock: 18, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800' },
  { id: 4, category: 'clothing', name: 'White Embroidered Kurta Set', slug: 'white-embroidered-kurta-set', description: 'Elegant two-piece set with delicate thread embroidery on pure white cotton.', price: 8990, stock: 12, image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800' },
  { id: 5, category: 'perfumes', name: 'Velvet Oud Eau de Parfum', slug: 'velvet-oud-eau-de-parfum', description: 'A warm, woody oud with notes of amber, vanilla, and soft musk. 100 ml.', price: 12500, stock: 25, image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800' },
  { id: 6, category: 'perfumes', name: 'Rose Petal Eau de Toilette', slug: 'rose-petal-eau-de-toilette', description: 'Fresh and floral with Turkish rose, peony, and white musk. 100 ml.', price: 7800, stock: 30, image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800' },
  { id: 7, category: 'perfumes', name: 'Golden Amber Intense', slug: 'golden-amber-intense', description: 'A rich blend of amber, sandalwood, and tonka bean for evening wear. 80 ml.', price: 9950, stock: 22, image: 'https://images.unsplash.com/photo-1608528577891-eb055944f2e2?w=800' },
  { id: 8, category: 'perfumes', name: 'Citrus Bloom Body Mist', slug: 'citrus-bloom-body-mist', description: 'Light, uplifting bergamot and neroli body mist for everyday freshness. 200 ml.', price: 3450, stock: 40, image: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=800' },
  { id: 9, category: 'watches', name: 'Classic Rose Gold Watch', slug: 'classic-rose-gold-watch', description: 'Minimal round dial with a rose gold case and genuine leather strap. Water resistant 30m.', price: 14990, stock: 10, image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800' },
  { id: 10, category: 'watches', name: 'Beige Leather Strap Watch', slug: 'beige-leather-strap-watch', description: 'Champagne dial with a soft beige leather strap and a slim stainless case.', price: 11490, stock: 12, image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800' },
  { id: 11, category: 'watches', name: 'Dark Brown Chronograph', slug: 'dark-brown-chronograph', description: 'Bold chronograph with a dark brown dial and matching brown leather strap.', price: 16900, stock: 8, image: 'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=800' },
  { id: 12, category: 'watches', name: 'Pearl Mesh Bracelet Watch', slug: 'pearl-mesh-bracelet-watch', description: 'Elegant mesh bracelet watch with a mother-of-pearl dial and crystal markers.', price: 13200, stock: 9, image: 'https://images.unsplash.com/photo-1619946794135-5bc917a27793?w=800' },
  { id: 13, category: 'heels', name: 'Nude Block Heel Pumps', slug: 'nude-block-heel-pumps', description: 'Comfortable 7cm block heel pumps in a soft nude tone. Ideal for office and events.', price: 6990, stock: 16, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800' },
  { id: 14, category: 'heels', name: 'Dark Brown Stiletto Heels', slug: 'dark-brown-stiletto-heels', description: 'Classic pointed-toe stilettos in rich dark brown leather. 9cm heel.', price: 8490, stock: 14, image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800' },
  { id: 15, category: 'heels', name: 'Beige Strappy Sandal Heels', slug: 'beige-strappy-sandal-heels', description: 'Delicate ankle-strap heels in beige suede with a padded insole.', price: 5990, stock: 18, image: 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=800' },
  { id: 16, category: 'heels', name: 'Ivory Kitten Heel Mules', slug: 'ivory-kitten-heel-mules', description: 'Open-back mules with a 4cm kitten heel in ivory faux leather.', price: 4990, stock: 20, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800' },
];

export const formatPKR = (amount) =>
  'PKR ' + Number(amount).toLocaleString('en-PK');