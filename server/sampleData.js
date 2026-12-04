// Built-in demo catalog used when MySQL is not connected yet (prices in PKR)
export const sampleCategories = [
  { id: 1, name: 'Clothing', slug: 'clothing' },
  { id: 2, name: 'Perfumes', slug: 'perfumes' },
  { id: 3, name: 'Watches', slug: 'watches' },
  { id: 4, name: 'Heels', slug: 'heels' },
];

const cat = Object.fromEntries(sampleCategories.map((c) => [c.id, c]));
const make = (id, category_id, name, slug, description, price_pkr, stock, image_url) => ({
  id, name, slug, description, price_pkr, stock, image_url,
  category_name: cat[category_id].name,
  category_slug: cat[category_id].slug,
});

export const sampleProducts = [
  make(1, 1, 'Ivory Linen Shirt Dress', 'ivory-linen-shirt-dress', 'A breezy knee-length shirt dress in soft ivory linen with a tie waist.', 6490, 20, 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800'),
  make(2, 1, 'Beige Cashmere-Blend Cardigan', 'beige-cashmere-blend-cardigan', 'Lightweight knit cardigan in warm beige, perfect over dresses.', 7890, 15, 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800'),
  make(3, 1, 'Dark Brown Wide-Leg Trousers', 'dark-brown-wide-leg-trousers', 'High-waisted wide-leg trousers with a fluid drape.', 5290, 18, 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800'),
  make(4, 1, 'White Embroidered Kurta Set', 'white-embroidered-kurta-set', 'Elegant two-piece set with delicate thread embroidery on white cotton.', 8990, 12, 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800'),
  make(5, 2, 'Velvet Oud Eau de Parfum', 'velvet-oud-eau-de-parfum', 'A warm, woody oud with notes of amber, vanilla and soft musk. 100 ml.', 12500, 25, 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800'),
  make(6, 2, 'Rose Petal Eau de Toilette', 'rose-petal-eau-de-toilette', 'Fresh and floral with Turkish rose, peony and white musk. 100 ml.', 7800, 30, 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800'),
  make(7, 2, 'Golden Amber Intense', 'golden-amber-intense', 'Rich amber, sandalwood and tonka bean for evening wear. 80 ml.', 9950, 22, 'https://images.unsplash.com/photo-1608528577891-eb055944f2e2?w=800'),
  make(8, 2, 'Citrus Bloom Body Mist', 'citrus-bloom-body-mist', 'Light bergamot and neroli body mist for everyday freshness. 200 ml.', 3450, 40, 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=800'),
  make(9, 3, 'Classic Rose Gold Watch', 'classic-rose-gold-watch', 'Minimal round dial with a rose gold case and leather strap. Water resistant 30m.', 14990, 10, 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800'),
  make(10, 3, 'Beige Leather Strap Watch', 'beige-leather-strap-watch', 'Champagne dial with a soft beige leather strap and slim case.', 11490, 12, 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800'),
  make(11, 3, 'Dark Brown Chronograph', 'dark-brown-chronograph', 'Bold chronograph with a dark brown dial and matching strap.', 16900, 8, 'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=800'),
  make(12, 3, 'Pearl Mesh Bracelet Watch', 'pearl-mesh-bracelet-watch', 'Mesh bracelet watch with a mother-of-pearl dial and crystal markers.', 13200, 9, 'https://images.unsplash.com/photo-1619946794135-5bc917a27793?w=800'),
  make(13, 4, 'Nude Block Heel Pumps', 'nude-block-heel-pumps', 'Comfortable 7cm block heel pumps in a soft nude tone.', 6990, 16, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800'),
  make(14, 4, 'Dark Brown Stiletto Heels', 'dark-brown-stiletto-heels', 'Classic pointed-toe stilettos in rich dark brown leather. 9cm heel.', 8490, 14, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800'),
  make(15, 4, 'Beige Strappy Sandal Heels', 'beige-strappy-sandal-heels', 'Delicate ankle-strap heels in beige suede with a padded insole.', 5990, 18, 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800'),
  make(16, 4, 'Ivory Kitten Heel Mules', 'ivory-kitten-heel-mules', 'Open-back mules with a 4cm kitten heel in ivory faux leather.', 4990, 20, 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=800'),
];