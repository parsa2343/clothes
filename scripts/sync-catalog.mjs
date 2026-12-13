import fs from 'node:fs';
import path from 'node:path';

const FX_TO_CAD = {
  CAD: 1,
  USD: 1.38,
  GBP: 1.75,
  EUR: 1.5,
  JPY: 0.0092,
};

const EXCLUDE_WORDS = [
  'hoodie',
  'hooded',
  'women',
  "women's",
  'womens',
  'kids',
  'youth',
  'toddler',
  'skirt',
  'dress',
  'bra',
  'legging',
  'skinny',
  'slim fit',
  'super skinny',
  'jeggings',
  'sock',
  'boxer',
  'brief',
  'underwear',
  'gift card',
  'beanie',
  'cap',
  'hat',
  'scarf',
  'glove',
  'tote',
  'bag',
  'belt',
  'wallet',
  'apron',
  'mug',
  'candle',
  'sweatpant',
  'jogger',
  'short ',
  'shorts',
];

function classifyCategory(title, productType = '') {
  const text = `${title} ${productType}`.toLowerCase();
  if (/(jacket|coat|overshirt|chore|parka|vest|blazer|smock|anorak|blouson)/.test(text)) {
    return 'Outerwear & Overshirts';
  }
  if (/(pant|trouser|jean|denim|chino|fatigue|carpenter|painter|slacks|corduroy pant)/.test(text)) {
    return 'Trousers & Denim';
  }
  if (/(cardigan|sweater|knit|crewneck|crew neck|pullover|jumper|fleece)/.test(text)) {
    return 'Knitwear & Sweaters';
  }
  if (/(henley|tee|t-shirt|tshirt|jersey)/.test(text)) {
    return 'Tees & Henleys';
  }
  if (/(shirt|oxford|flannel|chambray|poplin|camp|button|workshirt)/.test(text)) {
    return 'Shirts';
  }
  return null;
}

function stripHtml(html = '') {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

async function fetchBrandProducts(entry) {
  const url = `https://${entry.domain}/products.json?limit=250`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'AtelierNordCatalogSync/1.0 (+https://parsa2343.github.io/clothes/)',
        Accept: 'application/json',
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const data = await res.json();
    const products = Array.isArray(data.products) ? data.products : [];
    const fx = FX_TO_CAD[entry.currency] || 1;
    const curated = [];

    for (const p of products) {
      const title = (p.title || '').trim();
      const titleLower = title.toLowerCase();
      const typeLower = (p.product_type || '').toLowerCase();
      const tagsLower = Array.isArray(p.tags) ? p.tags.join(' ').toLowerCase() : String(p.tags || '').toLowerCase();
      const combined = `${titleLower} ${typeLower} ${tagsLower}`;

      if (EXCLUDE_WORDS.some((w) => combined.includes(w))) continue;

      const category = classifyCategory(title, p.product_type);
      if (!category) continue;

      const variants = Array.isArray(p.variants) ? p.variants : [];
      const availableVariants = variants.filter((v) => v.available !== false);
      if (variants.length > 0 && availableVariants.length === 0) continue;

      const rawPrice = parseFloat(availableVariants[0]?.price || variants[0]?.price || '0');
      const priceCad = Math.round(rawPrice * fx);
      if (!priceCad || priceCad <= 0 || priceCad > 300) continue;

      const image = p.images?.[0]?.src;
      if (!image) continue;

      const isBottom = category === 'Trousers & Denim';
      // Check if Medium/Large or 30/32 exists when variant titles are standard sizes
      const variantTitles = availableVariants.map((v) => String(v.title || '').toUpperCase());
      if (variantTitles.length > 0) {
        const hasFitSize = isBottom
          ? variantTitles.some((t) => /\b(30|31|32|M|MEDIUM)\b/.test(t))
          : variantTitles.some((t) => /\b(M|L|MEDIUM|LARGE)\b/.test(t));
        if (!hasFitSize) continue;
      }

      const sizes = isBottom ? ['30×32'] : ['M', 'L'];
      const defaultSize = isBottom ? '30×32' : 'M';
      const desc = stripHtml(p.body_html || '').slice(0, 150);

      curated.push({
        id: `live-${entry.brand.toLowerCase().replace(/[^a-z0-9]/g, '')}-${p.id}`,
        name: title,
        brand: entry.brand,
        origin: entry.origin,
        isCanadian: entry.isCanadian,
        category,
        styles: entry.styles,
        priceCad,
        sizes,
        defaultSize,
        fitNote: isBottom
          ? '30×32 Straight/Wide fit check. Verify inseam & rise on brand size chart.'
          : 'M / L relaxed fit check for 6\'0". Size up to L for a baggier drape.',
        fabric: p.product_type || entry.styles[0],
        description: desc || `Live listing from ${entry.brand} (${entry.origin}).`,
        image,
        brandUrl: `https://${entry.domain}/products/${p.handle}`,
        isLive: true,
      });
    }

    console.log(`✓ ${entry.brand}: ${curated.length} pieces matched (from ${products.length} total)`);
    return curated;
  } catch (err) {
    console.warn(`⚠ ${entry.brand} (${entry.domain}): ${err.message}`);
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const brandsPath = path.resolve('brands.json');
  const outPath = path.resolve('public/live-catalog.json');
  const brands = JSON.parse(fs.readFileSync(brandsPath, 'utf8'));

  const results = [];
  for (const b of brands) {
    const items = await fetchBrandProducts(b);
    results.push(...items);
  }

  const seenKeys = new Set();
  const seenImages = new Set();
  const deduped = results.filter((item) => {
    const key = `${item.brand.toLowerCase()}::${item.name.toLowerCase().replace(/\s+/g, ' ').trim()}`;
    if (seenKeys.has(key) || seenImages.has(item.image)) return false;
    seenKeys.add(key);
    seenImages.add(item.image);
    return true;
  });

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(
    outPath,
    JSON.stringify({ updatedAt: new Date().toISOString(), count: deduped.length, items: deduped }, null, 2)
  );
  console.log(`\nSaved ${deduped.length} unique live pieces (deduped from ${results.length}) to ${outPath}`);
}

main();
