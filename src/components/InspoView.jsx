import { useMemo, useState } from 'react';
import {
  Camera,
  Check,
  Copy,
  ExternalLink,
  Globe,
  Heart,
  Loader2,
  Search,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';

const COLOR_BUCKETS = [
  { name: 'Olive', rgb: [85, 98, 65], keywords: ['olive', 'moss', 'sage', 'forest', 'loden', 'field green', 'pine'] },
  { name: 'Navy', rgb: [38, 52, 82], keywords: ['navy', 'indigo', 'midnight', 'blue'] },
  { name: 'Charcoal', rgb: [62, 62, 64], keywords: ['charcoal', 'slate', 'grey', 'gray', 'ash'] },
  { name: 'Black', rgb: [28, 28, 30], keywords: ['black', 'obsidian'] },
  { name: 'Sand', rgb: [204, 186, 158], keywords: ['sand', 'stone', 'khaki', 'beige', 'oatmeal', 'natural', 'cream'] },
  { name: 'Ecru', rgb: [236, 229, 214], keywords: ['ecru', 'white', 'bone', 'chalk', 'ivory'] },
  { name: 'Brown', rgb: [112, 78, 52], keywords: ['brown', 'bark', 'mocha', 'espresso', 'tobacco', 'rust', 'pecan'] },
  { name: 'Bordeaux', rgb: [115, 42, 48], keywords: ['bordeaux', 'maroon', 'burgundy', 'wine', 'carmine'] },
];

const PIECE_KEYWORDS = [
  { label: 'Chore Coat / Overshirt', query: 'chore jacket overshirt', terms: ['chore', 'overshirt', 'jacket', 'coat', 'melton', 'field'] },
  { label: 'Cardigan / Knit', query: 'wool knit cardigan sweater', terms: ['cardigan', 'knit', 'sweater', 'vest', 'crewneck', 'wool'] },
  { label: 'Corduroy / Flannel', query: 'corduroy flannel shirt', terms: ['corduroy', 'flannel', 'tweed', 'plaid'] },
  { label: 'Oxford / Camp Shirt', query: 'oxford camp collar shirt', terms: ['oxford', 'camp', 'poplin', 'shirt'] },
  { label: 'Pleated Trousers', query: 'pleated wide trousers', terms: ['pleat', 'trouser', 'flannel', 'chino', 'wool'] },
  { label: 'Wide / Selvedge Denim', query: 'straight wide selvedge denim', terms: ['selvedge', 'denim', 'strong guy', 'true guy', 'jean'] },
  { label: 'Utility / Fatigue Pant', query: 'fatigue utility canvas pant', terms: ['fatigue', 'chef', 'painter', 'canvas', 'utility', 'work pant'] },
];

const ONLINE_SEARCH_STORES = [
  { brand: 'ANIÁN', domain: 'anianmfg.com', fx: 1 },
  { brand: '18 Waits', domain: '18waits.com', fx: 1 },
  { brand: 'Outclass', domain: 'outclass.ca', fx: 1 },
  { brand: 'Universal Works', domain: 'universalworks.com', fx: 1.75 },
  { brand: 'Wythe New York', domain: 'wythenewyork.com', fx: 1.38 },
  { brand: 'Taylor Stitch', domain: 'www.taylorstitch.com', fx: 1.38 },
  { brand: 'Percival', domain: 'www.percivalclo.com', fx: 1.75 },
  { brand: 'Okayama Denim', domain: 'www.okayamadenim.com', fx: 1.38 },
];

function nearestColorName(r, g, b) {
  let best = COLOR_BUCKETS[0];
  let bestDist = Infinity;
  for (const c of COLOR_BUCKETS) {
    const d = (r - c.rgb[0]) ** 2 + (g - c.rgb[1]) ** 2 + (b - c.rgb[2]) ** 2;
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }
  return best.name;
}

function extractPaletteFromImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = 48;
        canvas.height = 48;
        ctx.drawImage(img, 0, 0, 48, 48);
        const data = ctx.getImageData(0, 0, 48, 48).data;
        const counts = {};
        for (let i = 0; i < data.length; i += 16) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          if (r > 245 && g > 245 && b > 245) continue;
          const cname = nearestColorName(r, g, b);
          counts[cname] = (counts[cname] || 0) + 1;
        }
        const sorted = Object.entries(counts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 3)
          .map(([name]) => name);
        resolve(sorted.length > 0 ? sorted : ['Olive', 'Charcoal', 'Sand']);
      } catch {
        resolve(['Olive', 'Charcoal', 'Sand']);
      }
    };
    img.onerror = () => resolve(['Olive', 'Charcoal', 'Sand']);
    img.src = src;
  });
}

export default function InspoView({
  allCatalog,
  savedIds,
  onToggleSave,
  getSizeForItem,
}) {
  const [photos, setPhotos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('atelier_inspo_photos') || '[]');
    } catch {
      return [];
    }
  });
  const [activeId, setActiveId] = useState(photos[0]?.id || null);
  const [urlInput, setUrlInput] = useState('');
  const [copiedPhoto, setCopiedPhoto] = useState(false);
  const [onlineSearching, setOnlineSearching] = useState(false);
  const [onlineResults, setOnlineResults] = useState([]);

  const savePhotos = (next) => {
    setPhotos(next);
    try {
      localStorage.setItem('atelier_inspo_photos', JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  };

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const newEntries = [];
    for (const file of files.slice(0, 5)) {
      const dataUrl = await new Promise((res) => {
        const reader = new FileReader();
        reader.onload = () => res(reader.result);
        reader.readAsDataURL(file);
      });
      const thumb = await new Promise((res) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const maxW = 540;
          const scale = Math.min(1, maxW / img.width);
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          res(canvas.toDataURL('image/jpeg', 0.8));
        };
        img.src = dataUrl;
      });

      const colors = await extractPaletteFromImage(thumb);
      newEntries.push({
        id: `inspo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        src: thumb,
        isExternalUrl: false,
        colors,
        selectedPieces: ['Chore Coat / Overshirt', 'Pleated Trousers'],
        createdAt: new Date().toISOString(),
      });
    }

    const updated = [...newEntries, ...photos];
    savePhotos(updated);
    setActiveId(newEntries[0].id);
    setOnlineResults([]);
  };

  const handleAddUrl = async (e) => {
    e.preventDefault();
    const clean = urlInput.trim();
    if (!clean) return;
    const colors = await extractPaletteFromImage(clean);
    const entry = {
      id: `inspo-${Date.now()}`,
      src: clean,
      isExternalUrl: true,
      colors,
      selectedPieces: ['Chore Coat / Overshirt', 'Pleated Trousers'],
      createdAt: new Date().toISOString(),
    };
    const updated = [entry, ...photos];
    savePhotos(updated);
    setActiveId(entry.id);
    setUrlInput('');
    setOnlineResults([]);
  };

  const activePhoto = photos.find((p) => p.id === activeId) || photos[0] || null;

  const togglePieceTag = (label) => {
    if (!activePhoto) return;
    const exists = activePhoto.selectedPieces.includes(label);
    const nextPieces = exists
      ? activePhoto.selectedPieces.filter((x) => x !== label)
      : [...activePhoto.selectedPieces, label];
    savePhotos(
      photos.map((p) => (p.id === activePhoto.id ? { ...p, selectedPieces: nextPieces } : p))
    );
  };

  const toggleColorTag = (colorName) => {
    if (!activePhoto) return;
    const exists = activePhoto.colors.includes(colorName);
    const nextColors = exists
      ? activePhoto.colors.filter((x) => x !== colorName)
      : [...activePhoto.colors, colorName];
    savePhotos(
      photos.map((p) => (p.id === activePhoto.id ? { ...p, colors: nextColors } : p))
    );
  };

  // Copy uploaded photo to clipboard and open Google Lens so user can paste directly
  const handleCopyAndOpenLens = async () => {
    if (!activePhoto) return;
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise((res, rej) => {
        img.onload = res;
        img.onerror = rej;
        img.src = activePhoto.src;
      });
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      canvas.getContext('2d').drawImage(img, 0, 0);
      const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
      if (blob && navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([new window.ClipboardItem({ 'image/png': blob })]);
        setCopiedPhoto(true);
        setTimeout(() => setCopiedPhoto(false), 3000);
      }
    } catch {
      // Clipboard fallback
    }
    window.open('https://lens.google.com/', '_blank', 'noopener,noreferrer');
  };

  // Live online search across external menswear stores for detected outfit items
  const handleSearchOnlineStores = async () => {
    if (!activePhoto) return;
    setOnlineSearching(true);
    setOnlineResults([]);

    const primaryColor = activePhoto.colors[0] || '';
    const queries = activePhoto.selectedPieces
      .slice(0, 2)
      .map((lbl) => {
        const kw = PIECE_KEYWORDS.find((k) => k.label === lbl)?.query || lbl;
        return `${primaryColor} ${kw}`.trim();
      });
    const q = queries[0] || `${primaryColor} menswear`;

    const fetched = [];
    await Promise.all(
      ONLINE_SEARCH_STORES.map(async (store) => {
        const target = `https://${store.domain}/search/suggest.json?q=${encodeURIComponent(q)}&resources[type]=product&resources[limit]=4`;
        let json = null;
        try {
          const r = await fetch(target);
          if (r.ok) json = await r.json();
        } catch {
          // Try CORS proxy
        }
        if (!json) {
          try {
            const pr = await fetch(`https://corsproxy.io/?url=${encodeURIComponent(target)}`);
            if (pr.ok) json = await pr.json();
          } catch {
            // Skip unreachable
          }
        }
        const prods = json?.resources?.results?.products || [];
        for (const p of prods) {
          const priceCad = Math.round(parseFloat(p.price || '0') * store.fx);
          if (!priceCad || priceCad > 300) continue;
          if (/hoodie|women|sock|hat|cap|beanie/i.test(p.title || '')) continue;
          fetched.push({
            id: `online-${store.brand}-${p.id}`,
            name: p.title,
            brand: store.brand,
            priceCad,
            image: p.image,
            url: p.url?.startsWith('http') ? p.url : `https://${store.domain}${p.url}`,
          });
        }
      })
    );

    setOnlineResults(fetched);
    setOnlineSearching(false);
  };

  // Web search queries for each detected outfit item
  const webSearchQueries = useMemo(() => {
    if (!activePhoto) return [];
    const color = activePhoto.colors[0] || '';
    return activePhoto.selectedPieces.map((lbl) => {
      const q = `${color} ${PIECE_KEYWORDS.find((k) => k.label === lbl)?.query || lbl} menswear`.trim();
      return { label: lbl, query: q };
    });
  }, [activePhoto]);

  const deckMatches = useMemo(() => {
    if (!activePhoto) return [];
    const activeColorKeywords = activePhoto.colors.flatMap(
      (c) => COLOR_BUCKETS.find((b) => b.name === c)?.keywords || []
    );
    const activePieceTerms = activePhoto.selectedPieces.flatMap(
      (lbl) => PIECE_KEYWORDS.find((k) => k.label === lbl)?.terms || []
    );

    return allCatalog
      .map((item) => {
        const text = `${item.name} ${item.fabric} ${item.category} ${item.description}`.toLowerCase();
        let score = 0;
        for (const kw of activeColorKeywords) {
          if (text.includes(kw)) score += 3;
        }
        for (const term of activePieceTerms) {
          if (text.includes(term)) score += 4;
        }
        if (item.isCanadian) score += 1;
        return { item, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((x) => x.item);
  }, [activePhoto, allCatalog]);

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="grid-header">
        <div>
          <h2 className="grid-title">Outfit Inspo &amp; Online Reverse Search</h2>
          <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
            Upload an outfit photo or paste an image URL to reverse-search it on Google Lens, search live menswear stores online, or match pieces in your deck.
          </p>
        </div>
      </div>

      {/* Upload / URL Bar */}
      <div
        style={{
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          padding: '16px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          alignItems: 'center',
        }}
      >
        <label
          htmlFor="inspo-file-input"
          className="btn-primary"
          style={{ width: 'auto', padding: '10px 16px', cursor: 'pointer' }}
        >
          <Upload size={15} /> Upload Outfit Photo
          <input
            id="inspo-file-input"
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
        </label>

        <form onSubmit={handleAddUrl} style={{ display: 'flex', gap: '8px', flex: 1, minWidth: '240px' }}>
          <input
            type="url"
            placeholder="Or paste outfit image URL (https://...)"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            style={{
              flex: 1,
              padding: '9px 12px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg)',
              fontSize: '0.85rem',
            }}
          />
          <button type="submit" className="btn-outline" style={{ width: 'auto', padding: '9px 14px' }}>
            Add URL
          </button>
        </form>
      </div>

      {!activePhoto ? (
        <div className="empty-state" style={{ maxWidth: '100%', height: '280px' }}>
          <Camera size={36} color="#6b655e" />
          <h2>No inspiration photos yet</h2>
          <p style={{ color: 'var(--ink-muted)', fontSize: '0.88rem', maxWidth: 440 }}>
            Upload an outfit photo or paste an image URL to run a reverse image search on Google Lens &amp; Bing, search live stores online, and find matching garments under $300 CAD.
          </p>
        </div>
      ) : (
        <>
          {photos.length > 1 && (
            <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: 4 }}>
              {photos.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setActiveId(p.id);
                    setOnlineResults([]);
                  }}
                  style={{
                    width: 68,
                    height: 86,
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    border: p.id === activePhoto.id ? '2px solid var(--accent)' : '1px solid var(--border)',
                    flexShrink: 0,
                  }}
                >
                  <img src={p.src} alt="Inspo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          )}

          <div className="swipe-stage">
            <div
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                maxWidth: 440,
                width: '100%',
                margin: '0 auto',
              }}
            >
              <img
                src={activePhoto.src}
                alt="Outfit inspiration"
                style={{ width: '100%', maxHeight: 420, objectFit: 'cover', display: 'block' }}
              />
              <div style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                  Palette: {activePhoto.colors.join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const next = photos.filter((p) => p.id !== activePhoto.id);
                    savePhotos(next);
                    setActiveId(next[0]?.id || null);
                  }}
                  style={{ color: 'var(--maple)', fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                >
                  <Trash2 size={13} /> Delete
                </button>
              </div>
            </div>

            <aside className="inspector-panel">
              <div>
                <span className="inspector-eyebrow">
                  <Globe size={11} style={{ verticalAlign: 'middle' }} /> Online Reverse Image Search
                </span>
                <h3 className="inspector-title">Find This Exact Outfit Online</h3>
              </div>

              {/* Reverse Image Search Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {activePhoto.isExternalUrl ? (
                  <>
                    <a
                      href={`https://lens.google.com/uploadbyurl?url=${encodeURIComponent(activePhoto.src)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      <Search size={14} /> Reverse Search on Google Lens <ExternalLink size={13} />
                    </a>
                    <a
                      href={`https://www.bing.com/images/search?view=detailv2&iss=sbi&q=imgurl:${encodeURIComponent(activePhoto.src)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                    >
                      Bing Visual Search <ExternalLink size={13} />
                    </a>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={handleCopyAndOpenLens}
                    >
                      {copiedPhoto ? <Check size={14} /> : <Copy size={14} />}
                      {copiedPhoto ? 'Photo Copied! Paste in Google Lens ↗' : 'Copy Photo & Open Google Lens ↗'}
                    </button>
                    <p style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                      Copies your photo to clipboard and opens Google Lens—just tap Paste to find the exact pieces online.
                    </p>
                  </>
                )}
              </div>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
                <span className="spec-key" style={{ display: 'block', marginBottom: 6 }}>
                  <Sparkles size={11} style={{ verticalAlign: 'middle' }} /> Detected Colors &amp; Garments
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
                  {COLOR_BUCKETS.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      className={`chip ${activePhoto.colors.includes(c.name) ? 'active' : ''}`}
                      onClick={() => toggleColorTag(c.name)}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {PIECE_KEYWORDS.map((k) => (
                    <button
                      key={k.label}
                      type="button"
                      className={`chip ${activePhoto.selectedPieces.includes(k.label) ? 'active' : ''}`}
                      onClick={() => togglePieceTag(k.label)}
                    >
                      {k.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Store Search + Web Shopping Links */}
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <button
                  type="button"
                  className="btn-primary"
                  style={{ background: 'var(--ink)' }}
                  disabled={onlineSearching}
                  onClick={handleSearchOnlineStores}
                >
                  {onlineSearching ? <Loader2 size={14} className="spin" /> : <Globe size={14} />}
                  {onlineSearching ? 'Searching Live Stores...' : 'Search Live Menswear Stores Online'}
                </button>

                {webSearchQueries.map((wq) => (
                  <div key={wq.label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <a
                      href={`https://www.google.com/search?tbm=shop&q=${encodeURIComponent(wq.query)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="chip"
                      style={{ fontSize: '0.72rem' }}
                    >
                      Google Shopping: {wq.label} ↗
                    </a>
                    <a
                      href={`https://www.grailed.com/shop?q=${encodeURIComponent(wq.query)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="chip"
                      style={{ fontSize: '0.72rem' }}
                    >
                      Grailed ↗
                    </a>
                  </div>
                ))}
              </div>
            </aside>
          </div>

          {/* Live Online Store Results */}
          {onlineResults.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem' }}>
                Live Online Store Results ({onlineResults.length})
              </h3>
              <div className="wardrobe-grid">
                {onlineResults.map((item) => (
                  <article key={item.id} className="grid-card">
                    <div className="grid-card-img">
                      <img src={item.image} alt={item.name} />
                      <div className="card-badges-top">
                        <span className="origin-badge">Live Online</span>
                        <span className="price-badge">${item.priceCad} CAD</span>
                      </div>
                    </div>
                    <div className="grid-card-body">
                      <span className="card-brand">{item.brand}</span>
                      <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                        {item.name}
                      </strong>
                      <div className="grid-card-actions">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary"
                          style={{ padding: '7px 10px', fontSize: '0.78rem' }}
                        >
                          View Online <ExternalLink size={13} />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Matches in Local Deck */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: 'var(--ink-muted)' }}>
              Similar Pieces Already in Your Deck ({deckMatches.length})
            </h3>
            <div className="wardrobe-grid">
              {deckMatches.map((item) => {
                const isSaved = savedIds.includes(item.id);
                return (
                  <article key={item.id} className="grid-card">
                    <div className="grid-card-img">
                      <img src={item.image} alt={item.name} />
                      <div className="card-badges-top">
                        <span className={`origin-badge ${item.isCanadian ? 'canadian' : ''}`}>
                          {item.isCanadian ? `🍁 ${item.origin}` : item.origin}
                        </span>
                        <span className="price-badge">${item.priceCad} CAD</span>
                      </div>
                    </div>
                    <div className="grid-card-body">
                      <span className="card-brand">{item.brand}</span>
                      <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                        {item.name}
                      </strong>
                      <div className="grid-card-actions">
                        <button
                          type="button"
                          className={isSaved ? 'btn-outline' : 'btn-primary'}
                          style={{ padding: '7px 10px', fontSize: '0.78rem', flex: 1 }}
                          onClick={() => onToggleSave(item.id)}
                        >
                          <Heart size={14} fill={isSaved ? 'currentColor' : 'none'} />
                          {isSaved ? 'Saved' : `Save (${getSizeForItem(item)})`}
                        </button>
                        <a
                          href={item.brandUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ctrl-btn sm"
                          title={`Open ${item.brand}`}
                        >
                          <ExternalLink size={15} />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
