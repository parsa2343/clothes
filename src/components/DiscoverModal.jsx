import { useState } from 'react';
import { Loader2, Plus, Sparkles, X } from 'lucide-react';

const SUGGESTED_BRANDS = [
  { brand: 'École de Pensée', domain: 'ecoledepensee.com', origin: 'Montreal, QC', isCanadian: true, currency: 'CAD', styles: ['Minimalist', 'Dark Academia'] },
  { brand: 'James Coward', domain: 'jamescoward.com', origin: 'Vancouver, BC', isCanadian: true, currency: 'CAD', styles: ['Minimalist', 'Workwear'] },
  { brand: 'Percival', domain: 'www.percivalclo.com', origin: 'London, UK', isCanadian: false, currency: 'GBP', styles: ['Smart Casual', 'Eclectic Grandpa'] },
  { brand: 'Alex Mill', domain: 'www.alexmill.com', origin: 'New York, NY', isCanadian: false, currency: 'USD', styles: ['Workwear', 'Smart Casual'] },
  { brand: 'Wythe New York', domain: 'wythenewyork.com', origin: 'New York, NY', isCanadian: false, currency: 'USD', styles: ['Vintage', 'Workwear'] },
  { brand: 'YMC (You Must Create)', domain: 'www.youmustcreate.com', origin: 'London, UK', isCanadian: false, currency: 'GBP', styles: ['Downtown Boy', 'Eclectic Grandpa'] },
  { brand: 'Kardo', domain: 'kardo.co', origin: 'New Delhi, IN', isCanadian: false, currency: 'USD', styles: ['Eclectic Grandpa', 'Vintage'] },
  { brand: 'Folk', domain: 'www.folkclothing.com', origin: 'London, UK', isCanadian: false, currency: 'GBP', styles: ['Minimalist', 'Smart Casual'] },
];

const FX_TO_CAD = { CAD: 1, USD: 1.38, GBP: 1.75, EUR: 1.5 };
const EXCLUDE_WORDS = [
  'hoodie', 'hooded', 'women', "women's", 'womens', 'kids', 'skirt', 'dress',
  'skinny', 'slim fit', 'sock', 'underwear', 'gift card', 'beanie', 'cap', 'hat',
  'scarf', 'glove', 'tote', 'bag', 'belt', 'sweatpant', 'jogger', 'shorts',
];

function classifyCategory(title, productType = '') {
  const text = `${title} ${productType}`.toLowerCase();
  if (/(jacket|coat|overshirt|chore|parka|vest|blazer|smock|anorak)/.test(text)) return 'Outerwear & Overshirts';
  if (/(pant|trouser|jean|denim|chino|fatigue|carpenter|painter)/.test(text)) return 'Trousers & Denim';
  if (/(cardigan|sweater|knit|crewneck|pullover|jumper)/.test(text)) return 'Knitwear & Sweaters';
  if (/(henley|tee|t-shirt|tshirt|jersey)/.test(text)) return 'Tees & Henleys';
  if (/(shirt|oxford|flannel|chambray|poplin|camp|button)/.test(text)) return 'Shirts';
  return null;
}

export default function DiscoverModal({ isOpen, onClose, onAddItems, addedBrands }) {
  const [brandName, setBrandName] = useState('');
  const [domainInput, setDomainInput] = useState('');
  const [currency, setCurrency] = useState('CAD');
  const [isCanadian, setIsCanadian] = useState(true);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  if (!isOpen) return null;

  const fetchAndParseBrand = async ({ brand, domain, origin, isCanadian: isCa, currency: cur, styles }) => {
    const cleanDomain = domain.replace(/^https?:\/\//, '').replace(/\/.*$/, '').trim();
    if (!cleanDomain) return;

    setLoading(true);
    setStatusMsg(`Scanning ${cleanDomain} for pieces ≤ $300 CAD...`);

    const targetUrl = `https://${cleanDomain}/products.json?limit=150`;
    let data = null;

    try {
      const res = await fetch(targetUrl);
      if (res.ok) data = await res.json();
    } catch {
      // Fallback via CORS proxy if store blocks direct browser fetch
    }

    if (!data) {
      try {
        const proxyRes = await fetch(`https://corsproxy.io/?url=${encodeURIComponent(targetUrl)}`);
        if (proxyRes.ok) data = await proxyRes.json();
      } catch {
        // Handled below
      }
    }

    if (!data || !Array.isArray(data.products)) {
      setLoading(false);
      setStatusMsg(`Could not reach ${cleanDomain}/products.json directly. Add "${cleanDomain}" to brands.json in GitHub to sync it via GitHub Actions!`);
      return;
    }

    const fx = FX_TO_CAD[cur] || 1;
    const curated = [];
    for (const p of data.products) {
      const title = (p.title || '').trim();
      const combined = `${title} ${p.product_type || ''} ${Array.isArray(p.tags) ? p.tags.join(' ') : ''}`.toLowerCase();
      if (EXCLUDE_WORDS.some((w) => combined.includes(w))) continue;
      const category = classifyCategory(title, p.product_type);
      if (!category) continue;
      const variants = Array.isArray(p.variants) ? p.variants : [];
      const available = variants.filter((v) => v.available !== false);
      if (variants.length > 0 && available.length === 0) continue;
      const priceCad = Math.round(parseFloat(available[0]?.price || variants[0]?.price || '0') * fx);
      if (!priceCad || priceCad <= 0 || priceCad > 300) continue;
      const image = p.images?.[0]?.src;
      if (!image) continue;
      const isBottom = category === 'Trousers & Denim';

      curated.push({
        id: `custom-${brand.toLowerCase().replace(/[^a-z0-9]/g, '')}-${p.id}`,
        name: title,
        brand,
        origin: origin || (isCa ? 'Canada' : 'Independent'),
        isCanadian: Boolean(isCa),
        category,
        styles: styles || ['Smart Casual', 'Workwear'],
        priceCad,
        sizes: isBottom ? ['30×32'] : ['M', 'L'],
        defaultSize: isBottom ? '30×32' : 'M',
        fitNote: isBottom ? '30×32 Straight/Wide fit check.' : 'M / L relaxed fit check for 6\'0".',
        fabric: p.product_type || 'Curated Menswear',
        description: `Live listing from ${brand}.`,
        image,
        brandUrl: `https://${cleanDomain}/products/${p.handle}`,
        isLive: true,
      });
    }

    setLoading(false);
    if (curated.length === 0) {
      setStatusMsg(`Connected to ${brand}, but found 0 in-stock menswear pieces under $300 CAD.`);
    } else {
      onAddItems(brand, curated);
      setStatusMsg(`Added ${curated.length} live pieces from ${brand} to your deck!`);
      setBrandName('');
      setDomainInput('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchAndParseBrand({
      brand: brandName.trim() || domainInput.trim(),
      domain: domainInput,
      origin: isCanadian ? 'Canada' : 'Independent',
      isCanadian,
      currency,
      styles: ['Smart Casual', 'Workwear'],
    });
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h2>Discover &amp; Add Brands</h2>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
              Pull live under-$300 listings into your deck
            </span>
          </div>
          <button type="button" className="ctrl-btn sm" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-field">
              <label htmlFor="add-brand-name">Brand Name</label>
              <input
                id="add-brand-name"
                required
                placeholder="e.g. Ecologyst"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="add-brand-domain">Store Domain (Shopify)</label>
              <input
                id="add-brand-domain"
                required
                placeholder="e.g. ecologyst.com"
                value={domainInput}
                onChange={(e) => setDomainInput(e.target.value)}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', alignItems: 'center' }}>
              <div className="form-field">
                <label htmlFor="add-brand-cur">Store Currency</label>
                <select
                  id="add-brand-cur"
                  className="select-control"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                >
                  <option value="CAD">CAD ($)</option>
                  <option value="USD">USD ($ → CAD)</option>
                  <option value="GBP">GBP (£ → CAD)</option>
                  <option value="EUR">EUR (€ → CAD)</option>
                </select>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', marginTop: 14 }}>
                <input
                  type="checkbox"
                  checked={isCanadian}
                  onChange={(e) => setIsCanadian(e.target.checked)}
                />
                🍁 Canadian Brand
              </label>
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? <Loader2 size={15} className="spin" /> : <Plus size={15} />}
              {loading ? 'Scanning Store...' : 'Fetch & Add Brand'}
            </button>
          </form>

          {statusMsg && (
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg)',
                border: '1px solid var(--border-strong)',
                fontSize: '0.8rem',
              }}
            >
              {statusMsg}
            </div>
          )}

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '14px' }}>
            <span className="spec-key" style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 10 }}>
              <Sparkles size={12} /> 1-Tap Niche Brands to Add
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {SUGGESTED_BRANDS.map((b) => {
                const alreadyAdded = addedBrands.includes(b.brand);
                return (
                  <div
                    key={b.domain}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 12px',
                      background: 'var(--bg)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-sm)',
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: '0.86rem', display: 'block' }}>{b.brand}</strong>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--ink-muted)' }}>
                        {b.isCanadian ? `🍁 ${b.origin}` : b.origin} · {b.domain}
                      </span>
                    </div>
                    <button
                      type="button"
                      className={alreadyAdded ? 'btn-outline' : 'btn-primary'}
                      style={{ width: 'auto', padding: '6px 12px', fontSize: '0.75rem' }}
                      disabled={loading}
                      onClick={() => fetchAndParseBrand(b)}
                    >
                      {alreadyAdded ? 'Refresh' : '+ Add'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
