import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Camera,
  Download,
  ExternalLink,
  EyeOff,
  FilterX,
  Grid,
  Heart,
  Layers,
  MapPin,
  Plus,
  RotateCcw,
  ShoppingBag,
  Shuffle,
  Trash2,
  X,
} from 'lucide-react';
import { CATALOG, CATEGORIES, PRICE_CAPS, STYLES } from './data/catalog';
import SwipeCard from './components/SwipeCard';
import BagDrawer from './components/BagDrawer';
import DiscoverModal from './components/DiscoverModal';
import RemoveSimilarModal from './components/RemoveSimilarModal';
import InspoView from './components/InspoView';

export default function App() {
  const [view, setView] = useState('swipe'); // 'swipe' | 'inspo' | 'saved' | 'catalog'
  const [category, setCategory] = useState('All');
  const [styleFilter, setStyleFilter] = useState('All');
  const [brandFilter, setBrandFilter] = useState('All');
  const [maxPrice, setMaxPrice] = useState(300);
  const [canadianOnly, setCanadianOnly] = useState(false);
  const [catalogLimit, setCatalogLimit] = useState(24);
  const [shuffleTick, setShuffleTick] = useState(0);
  const [isRemoveSimilarOpen, setIsRemoveSimilarOpen] = useState(false);

  const [passStats, setPassStats] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('atelier_pass_stats') || '{"brands":{},"categories":{}}');
    } catch {
      return { brands: {}, categories: {} };
    }
  });

  const [mutedBrands, setMutedBrands] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('atelier_muted_brands') || '[]');
    } catch {
      return [];
    }
  });

  const [liveItems, setLiveItems] = useState([]);
  const [customItems, setCustomItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('atelier_custom_items') || '[]');
    } catch {
      return [];
    }
  });
  const [isDiscoverOpen, setIsDiscoverOpen] = useState(false);

  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('atelier_saved') || '[]');
    } catch {
      return [];
    }
  });

  const [passedIds, setPassedIds] = useState([]);
  const [history, setHistory] = useState([]); // { id, action: 'like' | 'pass' }
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState({});
  const [toast, setToast] = useState(null);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    localStorage.setItem('atelier_pass_stats', JSON.stringify(passStats));
  }, [passStats]);

  useEffect(() => {
    localStorage.setItem('atelier_muted_brands', JSON.stringify(mutedBrands));
  }, [mutedBrands]);

  useEffect(() => {
    localStorage.setItem('atelier_custom_items', JSON.stringify(customItems));
  }, [customItems]);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}live-catalog.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.items)) {
          setLiveItems(data.items);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    localStorage.setItem('atelier_saved', JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    setIsStandalone(standalone);

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    const onAppInstalled = () => {
      setInstallPrompt(null);
      setIsStandalone(true);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }, []);

  const toggleMuteBrand = useCallback(
    (brand) => {
      setMutedBrands((prev) => {
        const isMuted = prev.includes(brand);
        if (isMuted) {
          showToast(`Restored ${brand} to your deck`);
          return prev.filter((b) => b !== brand);
        } else {
          if (brandFilter === brand) setBrandFilter('All');
          showToast(`Hidden ${brand} from deck & future syncs`);
          return [...prev, brand];
        }
      });
    },
    [brandFilter, showToast]
  );

  const rawCatalog = useMemo(() => {
    const liveBrands = new Set(liveItems.map((i) => i.brand));
    const fallbackOnly = CATALOG.filter((i) => !liveBrands.has(i.brand));
    const merged = [...customItems, ...liveItems, ...fallbackOnly];
    const seenIds = new Set();
    const seenNames = new Set();
    return merged.filter((item) => {
      const nameKey = `${item.brand.toLowerCase()}::${item.name.toLowerCase().replace(/\s+/g, ' ').trim()}`;
      if (seenIds.has(item.id) || seenNames.has(nameKey)) return false;
      seenIds.add(item.id);
      seenNames.add(nameKey);
      return true;
    });
  }, [customItems, liveItems]);

  const brandStats = useMemo(() => {
    const map = {};
    for (const item of rawCatalog) {
      if (!map[item.brand]) {
        map[item.brand] = {
          brand: item.brand,
          origin: item.origin,
          isCanadian: item.isCanadian,
          count: 0,
        };
      }
      map[item.brand].count += 1;
    }
    return Object.values(map).sort(
      (a, b) => Number(b.isCanadian) - Number(a.isCanadian) || b.count - a.count
    );
  }, [rawCatalog]);

  const allCatalog = useMemo(() => {
    const mutedSet = new Set(mutedBrands);
    return rawCatalog.filter((item) => !mutedSet.has(item.brand));
  }, [rawCatalog, mutedBrands]);

  const brandsList = useMemo(() => {
    return ['All', ...Array.from(new Set(allCatalog.map((i) => i.brand)))];
  }, [allCatalog]);

  // Compute style affinity from saved items to personalize recommendations
  const styleAffinity = useMemo(() => {
    const counts = {};
    for (const item of rawCatalog) {
      if (savedIds.includes(item.id)) {
        for (const s of item.styles) {
          counts[s] = (counts[s] || 0) + 1;
        }
      }
    }
    return counts;
  }, [rawCatalog, savedIds]);

  // Filtered catalog (prioritizing live items, Canadian brands, and user's saved style affinity)
  const filteredCatalog = useMemo(() => {
    const base = allCatalog.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (styleFilter !== 'All' && !item.styles.includes(styleFilter)) return false;
      if (brandFilter !== 'All' && item.brand !== brandFilter) return false;
      if (item.priceCad > maxPrice) return false;
      if (canadianOnly && !item.isCanadian) return false;
      return true;
    });

    if (shuffleTick === 0) {
      const score = (item) =>
        item.styles.reduce((sum, s) => sum + (styleAffinity[s] || 0), 0);
      return base.sort(
        (a, b) =>
          Number(Boolean(b.isLive)) - Number(Boolean(a.isLive)) ||
          score(b) - score(a) ||
          Number(b.isCanadian) - Number(a.isCanadian)
      );
    }
    const copy = [...base];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 31 + shuffleTick * 17) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [allCatalog, category, styleFilter, brandFilter, maxPrice, canadianOnly, shuffleTick, styleAffinity]);

  const savedItems = useMemo(() => {
    return allCatalog.filter((item) => savedIds.includes(item.id));
  }, [allCatalog, savedIds]);

  const savedByBrand = useMemo(() => {
    return Object.values(
      savedItems.reduce((acc, item) => {
        if (!acc[item.brand]) {
          acc[item.brand] = {
            brand: item.brand,
            origin: item.origin,
            isCanadian: item.isCanadian,
            brandUrl: item.brandUrl,
            items: [],
            subtotal: 0,
          };
        }
        acc[item.brand].items.push(item);
        acc[item.brand].subtotal += item.priceCad;
        return acc;
      }, {})
    ).sort((a, b) => Number(b.isCanadian) - Number(a.isCanadian));
  }, [savedItems]);

  const savedBrandSet = useMemo(() => new Set(savedItems.map((i) => i.brand)), [savedItems]);
  const savedCategorySet = useMemo(() => new Set(savedItems.map((i) => i.category)), [savedItems]);

  const autoPausedBrands = useMemo(() => {
    const paused = new Set();
    for (const [b, count] of Object.entries(passStats.brands || {})) {
      if (count >= 4 && !savedBrandSet.has(b)) paused.add(b);
    }
    return paused;
  }, [passStats, savedBrandSet]);

  const autoPausedCategories = useMemo(() => {
    const paused = new Set();
    for (const [c, count] of Object.entries(passStats.categories || {})) {
      if (count >= 6 && !savedCategorySet.has(c)) paused.add(c);
    }
    return paused;
  }, [passStats, savedCategorySet]);

  const swipeDeck = useMemo(() => {
    const seen = new Set([...savedIds, ...passedIds]);
    return filteredCatalog.filter((item) => {
      if (seen.has(item.id)) return false;
      if (brandFilter === 'All' && autoPausedBrands.has(item.brand)) return false;
      if (category === 'All' && autoPausedCategories.has(item.category)) return false;
      return true;
    });
  }, [filteredCatalog, savedIds, passedIds, brandFilter, category, autoPausedBrands, autoPausedCategories]);

  const activeCard = swipeDeck[0] || null;
  const nextCard = swipeDeck[1] || null;

  const handleSwipe = useCallback(
    (action, item) => {
      if (!item) return;
      setHistory((prev) => [...prev, { id: item.id, action }]);
      if (action === 'like') {
        setSavedIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
        showToast(`Saved under ${item.brand}`);
      } else {
        setPassedIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
        setPassStats((prev) => {
          const nextBrands = { ...prev.brands, [item.brand]: (prev.brands?.[item.brand] || 0) + 1 };
          const nextCats = { ...prev.categories, [item.category]: (prev.categories?.[item.category] || 0) + 1 };
          if (nextBrands[item.brand] === 4 && !savedBrandSet.has(item.brand)) {
            showToast(`Paused ${item.brand} after repeated passes`);
          } else if (nextCats[item.category] === 6 && !savedCategorySet.has(item.category)) {
            showToast(`Paused ${item.category} after repeated passes`);
          }
          return { brands: nextBrands, categories: nextCats };
        });
      }
    },
    [showToast, savedBrandSet, savedCategorySet]
  );

  const handleUndo = useCallback(() => {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    if (last.action === 'like') {
      setSavedIds((prev) => prev.filter((id) => id !== last.id));
    } else {
      setPassedIds((prev) => prev.filter((id) => id !== last.id));
    }
  }, [history]);

  const handleResetDeck = () => {
    setPassedIds([]);
    setHistory([]);
    setPassStats({ brands: {}, categories: {} });
    showToast('Deck & pass preferences refreshed');
  };

  const getSizeForItem = (item) => selectedSize[item.id] || item.defaultSize;

  const handleSaveAndOpenCart = (item) => {
    setSavedIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
    setIsBagOpen(true);
  };

  // Keyboard shortcuts in swipe view
  useEffect(() => {
    if (view !== 'swipe' || isBagOpen) return;
    const onKeyDown = (e) => {
      if (!activeCard) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleSwipe('like', activeCard);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleSwipe('pass', activeCard);
      } else if (e.key === 'Backspace') {
        handleUndo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view, isBagOpen, activeCard, handleSwipe, handleUndo]);

  const handleInstallApp = async () => {
    if (installPrompt) {
      installPrompt.prompt();
      const { outcome } = await installPrompt.userChoice;
      if (outcome === 'accepted') {
        setInstallPrompt(null);
      }
    } else {
      showToast('Use your browser menu: Share → Add to Home Screen or Install App');
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand-lockup">
            <h1 className="brand-title">ATELIER NORD</h1>
            <span className="brand-sub">Niche &amp; Canadian Menswear</span>
          </div>

          <div className="profile-pill" title="Curated to your exact fit profile">
            <span>Fit:</span>
            <strong>6&apos;0&quot; · M/L Tops · 30×32 Straight/Wide · ≤$300</strong>
          </div>

          <nav className="nav-actions" aria-label="Main navigation">
            <button
              type="button"
              id="nav-swipe"
              className={`nav-tab desktop-only-tab ${view === 'swipe' ? 'active' : ''}`}
              onClick={() => setView('swipe')}
            >
              <Layers size={15} />
              Swipe
            </button>
            <button
              type="button"
              id="nav-inspo"
              className={`nav-tab desktop-only-tab ${view === 'inspo' ? 'active' : ''}`}
              onClick={() => setView('inspo')}
            >
              <Camera size={15} />
              Inspo
            </button>
            <button
              type="button"
              id="nav-saved"
              className={`nav-tab desktop-only-tab ${view === 'saved' ? 'active' : ''}`}
              onClick={() => setView('saved')}
            >
              <Bookmark size={15} />
              Saved
              {savedItems.length > 0 && <span className="count-badge">{savedItems.length}</span>}
            </button>
            <button
              type="button"
              id="nav-catalog"
              className={`nav-tab desktop-only-tab ${view === 'catalog' ? 'active' : ''}`}
              onClick={() => setView('catalog')}
            >
              <Grid size={15} />
              Catalog
            </button>
            <button
              type="button"
              id="open-bag-btn"
              className="nav-tab"
              style={{ border: '1px solid var(--border-strong)' }}
              onClick={() => setIsBagOpen(true)}
            >
              <ShoppingBag size={15} />
              Cart
              {savedItems.length > 0 && <span className="count-badge">{savedItems.length}</span>}
            </button>
            {!isStandalone && (
              <button
                type="button"
                id="install-pwa-btn"
                className="nav-tab"
                style={{ background: 'var(--accent)', color: '#fdfbf7' }}
                onClick={handleInstallApp}
                title="Download & install ATELIER NORD app"
              >
                <Download size={14} />
                Install
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="main-content">
        {/* Filter Bar */}
        <section className="filter-bar" aria-label="Catalog filters">
          <div className="filter-row">
            <div className="filter-types-scroll">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip ${category === cat ? 'active' : ''}`}
                  onClick={() => {
                    setCategory(cat);
                    setCatalogLimit(24);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="filter-selects-row">
              <button
                type="button"
                id="filter-canadian-btn"
                className={`chip maple ${canadianOnly ? 'active' : ''}`}
                onClick={() => {
                  setCanadianOnly((v) => !v);
                  setCatalogLimit(24);
                }}
              >
                🍁 Canadian
              </button>

              <select
                id="filter-brand-select"
                className="select-control"
                aria-label="Filter by brand"
                value={brandFilter}
                onChange={(e) => {
                  setBrandFilter(e.target.value);
                  setCatalogLimit(24);
                }}
              >
                {brandsList.map((b) => (
                  <option key={b} value={b}>
                    {b === 'All' ? 'All Brands' : b}
                  </option>
                ))}
              </select>

              <button
                type="button"
                id="open-discover-btn"
                className="chip"
                style={{ borderColor: 'var(--accent)', color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                onClick={() => setIsDiscoverOpen(true)}
              >
                <Plus size={12} /> Add Brand
              </button>

              <select
                id="filter-style-select"
                className="select-control"
                aria-label="Filter by style aesthetic"
                value={styleFilter}
                onChange={(e) => {
                  setStyleFilter(e.target.value);
                  setCatalogLimit(24);
                }}
              >
                {STYLES.map((s) => (
                  <option key={s} value={s}>
                    {s === 'All' ? 'All Styles' : s}
                  </option>
                ))}
              </select>

              <select
                id="filter-price-select"
                className="select-control"
                aria-label="Filter by max price"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(Number(e.target.value));
                  setCatalogLimit(24);
                }}
              >
                {PRICE_CAPS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* SWIPE VIEW */}
        {view === 'swipe' && (
          <section className="swipe-stage">
            <div className="deck-column">
              <div className="deck-status-row">
                <span>
                  {swipeDeck.length} {swipeDeck.length === 1 ? 'piece' : 'pieces'} in deck
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setShuffleTick((t) => t + 1);
                    showToast('Shuffled deck');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--ink)',
                    fontWeight: 500,
                  }}
                >
                  <Shuffle size={12} /> Shuffle
                </button>
              </div>

              {activeCard ? (
                <>
                  <div className="card-stack">
                    {nextCard && (
                      <SwipeCard key={nextCard.id} item={nextCard} isFront={false} onSwipe={handleSwipe} />
                    )}
                    <SwipeCard key={activeCard.id} item={activeCard} isFront={true} onSwipe={handleSwipe} />
                  </div>

                  <div className="swipe-controls">
                    <button
                      type="button"
                      id="btn-undo"
                      className="ctrl-btn sm"
                      onClick={handleUndo}
                      disabled={history.length === 0}
                      title="Undo last swipe (Backspace)"
                      aria-label="Undo last swipe"
                    >
                      <RotateCcw size={18} />
                    </button>

                    <button
                      type="button"
                      id="btn-pass"
                      className="ctrl-btn lg pass"
                      onClick={() => handleSwipe('pass', activeCard)}
                      title="Pass (Left Arrow)"
                      aria-label="Pass piece"
                    >
                      <X size={26} />
                    </button>

                    <button
                      type="button"
                      id="btn-like"
                      className="ctrl-btn lg like"
                      onClick={() => handleSwipe('like', activeCard)}
                      title="Save to Brand Cart (Right Arrow)"
                      aria-label="Save piece"
                    >
                      <Heart size={25} />
                    </button>

                    <button
                      type="button"
                      id="btn-remove-similar"
                      className="ctrl-btn sm"
                      style={{ color: 'var(--maple)', borderColor: 'rgba(158, 59, 43, 0.3)' }}
                      onClick={() => setIsRemoveSimilarOpen(true)}
                      title="Remove all similar pieces"
                      aria-label="Remove all similar pieces"
                    >
                      <FilterX size={18} />
                    </button>

                    <button
                      type="button"
                      id="btn-quick-bag"
                      className="ctrl-btn bag"
                      onClick={() => handleSaveAndOpenCart(activeCard)}
                    >
                      <ShoppingBag size={16} />
                      Brand Cart ({savedItems.length})
                    </button>
                  </div>

                  <p className="keyboard-hint">
                    Drag card or use ← Pass · → Save · Backspace Undo
                  </p>
                </>
              ) : (
                <div className="empty-state">
                  <h2>You&apos;ve seen this selection</h2>
                  <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
                    Discover &amp; pull in new niche brands or revisit passed pieces to keep swiping. You have{' '}
                    <strong>{savedItems.length}</strong> saved pieces across{' '}
                    <strong>{savedByBrand.length}</strong> brands.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', marginTop: '8px' }}>
                    <button type="button" className="btn-primary" style={{ width: 'auto' }} onClick={() => setIsDiscoverOpen(true)}>
                      <Plus size={15} /> Add More Brands
                    </button>
                    <button type="button" className="btn-outline" style={{ width: 'auto' }} onClick={handleResetDeck}>
                      Revisit Passed
                    </button>
                    <button type="button" className="btn-outline" style={{ width: 'auto' }} onClick={() => setView('saved')}>
                      Saved ({savedItems.length})
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Editorial Inspector */}
            {activeCard && (
              <aside className="inspector-panel">
                <div>
                  <span className="inspector-eyebrow">
                    {activeCard.isCanadian ? '🍁 Canadian Independent' : 'Independent Label'} ·{' '}
                    {activeCard.origin}
                  </span>
                  <h3 className="inspector-title">{activeCard.brand}</h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)', marginTop: 4 }}>
                    {activeCard.description}
                  </p>
                </div>

                <div className="spec-list">
                  <div className="spec-item">
                    <span className="spec-key">Material &amp; Construction</span>
                    <span className="spec-val">{activeCard.fabric}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-key">Tailored Fit Note (6&apos;0&quot;)</span>
                    <span className="spec-val">{activeCard.fitNote}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-key">Price</span>
                    <span className="spec-val" style={{ fontFamily: 'var(--font-mono)', fontWeight: 500 }}>
                      ${activeCard.priceCad} CAD
                    </span>
                  </div>
                </div>

                <div>
                  <span className="spec-key" style={{ display: 'block', marginBottom: 8 }}>
                    Preferred Size
                  </span>
                  <div className="size-selector">
                    {activeCard.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        className={`size-btn ${getSizeForItem(activeCard) === sz ? 'active' : ''}`}
                        onClick={() =>
                          setSelectedSize((prev) => ({ ...prev, [activeCard.id]: sz }))
                        }
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => handleSaveAndOpenCart(activeCard)}
                  >
                    <Bookmark size={16} />
                    Save to {activeCard.brand} Cart
                  </button>
                  <a
                    href={activeCard.brandUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    Open {activeCard.brand} Store <ExternalLink size={14} />
                  </a>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => setIsRemoveSimilarOpen(true)}
                  >
                    <FilterX size={14} /> Remove All Similar...
                  </button>
                  <button
                    type="button"
                    className="btn-outline"
                    style={{ color: 'var(--maple)', borderColor: 'rgba(158, 59, 43, 0.28)' }}
                    onClick={() => toggleMuteBrand(activeCard.brand)}
                  >
                    <EyeOff size={14} /> Hide {activeCard.brand}
                  </button>
                </div>
              </aside>
            )}
          </section>
        )}

        {/* INSPO VIEW */}
        {view === 'inspo' && (
          <InspoView
            allCatalog={allCatalog}
            savedIds={savedIds}
            getSizeForItem={getSizeForItem}
            onToggleSave={(id) =>
              setSavedIds((prev) =>
                prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
              )
            }
          />
        )}

        {/* SAVED VIEW — CATEGORIZED BY BRAND */}
        {view === 'saved' && (
          <section style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="grid-header">
              <div>
                <h2 className="grid-title">
                  Saved by Brand ({savedItems.length} {savedItems.length === 1 ? 'piece' : 'pieces'})
                </h2>
                <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                  Your saved pieces are grouped under each brand so you can jump straight to their store.
                </p>
              </div>
              <button
                type="button"
                className="btn-outline"
                style={{ width: 'auto' }}
                onClick={() => setView('swipe')}
              >
                Back to Swipe Deck
              </button>
            </div>

            {savedByBrand.length === 0 ? (
              <div className="empty-state" style={{ maxWidth: '100%', height: '320px' }}>
                <h2>No saved pieces yet</h2>
                <p style={{ color: 'var(--ink-muted)' }}>
                  Swipe right on any garment you like to group it under its brand cart.
                </p>
                <button
                  type="button"
                  className="btn-primary"
                  style={{ width: 'auto' }}
                  onClick={() => setView('swipe')}
                >
                  Start Swiping
                </button>
              </div>
            ) : (
              savedByBrand.map((group) => (
                <div
                  key={group.brand}
                  style={{
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                      paddingBottom: '12px',
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', lineHeight: 1.1 }}>
                        {group.brand}
                      </h3>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          color: 'var(--ink-muted)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <MapPin size={11} />
                        {group.isCanadian ? `🍁 ${group.origin}` : group.origin} · {group.items.length}{' '}
                        {group.items.length === 1 ? 'piece' : 'pieces'} · ${group.subtotal} CAD
                      </span>
                    </div>

                    <a
                      href={group.brandUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{ width: 'auto', padding: '10px 16px', fontSize: '0.84rem' }}
                    >
                      Open {group.brand} Store ({group.items.length}) <ExternalLink size={14} />
                    </a>
                  </div>

                  <div className="wardrobe-grid">
                    {group.items.map((item) => (
                      <article key={item.id} className="grid-card">
                        <div className="grid-card-img">
                          <img src={item.image} alt={item.name} />
                          <div className="card-badges-top">
                            <span className="origin-badge">{item.category}</span>
                            <span className="price-badge">${item.priceCad} CAD</span>
                          </div>
                        </div>
                        <div className="grid-card-body">
                          <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                            {item.name}
                          </strong>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                            Size: {getSizeForItem(item)}
                          </span>
                          <div className="grid-card-actions">
                            <a
                              href={item.brandUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-outline"
                              style={{ padding: '7px 10px', fontSize: '0.78rem', flex: 1 }}
                            >
                              View on {item.brand} <ExternalLink size={12} />
                            </a>
                            <button
                              type="button"
                              className="ctrl-btn sm"
                              title="Remove from Saved"
                              onClick={() => setSavedIds((prev) => prev.filter((id) => id !== item.id))}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))
            )}
          </section>
        )}

        {/* FULL CATALOG VIEW */}
        {view === 'catalog' && (
          <section style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div className="grid-header">
              <h2 className="grid-title">Curated Catalog ({filteredCatalog.length})</h2>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                {brandStats.length - mutedBrands.length} Active Brands · {mutedBrands.length} Hidden · All ≤ $300 CAD
              </span>
            </div>

            <div
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                padding: '14px 16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span className="spec-key">
                  Brands &amp; Preferences — Tap any brand to hide/show in your deck &amp; future syncs
                </span>
                {mutedBrands.length > 0 && (
                  <button
                    type="button"
                    className="chip"
                    onClick={() => {
                      setMutedBrands([]);
                      showToast('Restored all hidden brands');
                    }}
                  >
                    Restore All ({mutedBrands.length})
                  </button>
                )}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {brandStats.map((b) => {
                  const isMuted = mutedBrands.includes(b.brand);
                  return (
                    <button
                      key={b.brand}
                      type="button"
                      className={`chip ${!isMuted ? 'active' : ''}`}
                      style={
                        isMuted
                          ? { opacity: 0.55, textDecoration: 'line-through' }
                          : undefined
                      }
                      onClick={() => toggleMuteBrand(b.brand)}
                      title={isMuted ? `Click to restore ${b.brand}` : `Click to hide ${b.brand}`}
                    >
                      {b.isCanadian ? '🍁 ' : b.origin.includes('Japan') ? '🇯🇵 ' : ''}
                      {b.brand} ({b.count}) {isMuted ? '↺' : '✕'}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="wardrobe-grid">
              {filteredCatalog.slice(0, catalogLimit).map((item) => {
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
                      <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                        {item.name}
                      </strong>
                      <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{item.fitNote}</p>
                      <div className="grid-card-actions">
                        <button
                          type="button"
                          className={isSaved ? 'btn-outline' : 'btn-primary'}
                          style={{ padding: '8px 10px', fontSize: '0.78rem', flex: 1 }}
                          onClick={() =>
                            setSavedIds((prev) =>
                              isSaved ? prev.filter((id) => id !== item.id) : [...prev, item.id]
                            )
                          }
                        >
                          <Heart size={14} fill={isSaved ? 'currentColor' : 'none'} />
                          {isSaved ? 'Saved' : `Save (${getSizeForItem(item)})`}
                        </button>
                        <a
                          href={item.brandUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ctrl-btn sm"
                          title={`Open ${item.brand} store`}
                        >
                          <ExternalLink size={15} />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {filteredCatalog.length > catalogLimit && (
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
                <button
                  type="button"
                  className="btn-outline"
                  style={{ width: 'auto', padding: '10px 24px' }}
                  onClick={() => setCatalogLimit((n) => n + 24)}
                >
                  Show More ({filteredCatalog.length - catalogLimit} remaining)
                </button>
              </div>
            )}
          </section>
        )}
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <button
          type="button"
          className={`mobile-nav-btn ${view === 'swipe' ? 'active' : ''}`}
          onClick={() => setView('swipe')}
        >
          <Layers size={18} />
          <span>Swipe</span>
        </button>
        <button
          type="button"
          className={`mobile-nav-btn ${view === 'inspo' ? 'active' : ''}`}
          onClick={() => setView('inspo')}
        >
          <Camera size={18} />
          <span>Inspo</span>
        </button>
        <button
          type="button"
          className={`mobile-nav-btn ${view === 'saved' ? 'active' : ''}`}
          onClick={() => setView('saved')}
        >
          <Bookmark size={18} />
          <span>Saved</span>
          {savedItems.length > 0 && <span className="mobile-nav-badge">{savedItems.length}</span>}
        </button>
        <button
          type="button"
          className={`mobile-nav-btn ${view === 'catalog' ? 'active' : ''}`}
          onClick={() => setView('catalog')}
        >
          <Grid size={18} />
          <span>Catalog</span>
        </button>
        <button
          type="button"
          className="mobile-nav-btn"
          onClick={() => setIsBagOpen(true)}
        >
          <ShoppingBag size={18} />
          <span>Cart</span>
          {savedItems.length > 0 && <span className="mobile-nav-badge">{savedItems.length}</span>}
        </button>
      </nav>

      <BagDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        savedItems={savedItems}
        getSizeForItem={getSizeForItem}
        onRemoveSaved={(id) => setSavedIds((prev) => prev.filter((x) => x !== id))}
        onClearSaved={() => setSavedIds([])}
      />

      <RemoveSimilarModal
        isOpen={isRemoveSimilarOpen}
        onClose={() => setIsRemoveSimilarOpen(false)}
        anchorItem={activeCard}
        deckItems={swipeDeck}
        onConfirmRemove={(idsToRemove) => {
          setPassedIds((prev) => Array.from(new Set([...prev, ...idsToRemove])));
          showToast(`Removed ${idsToRemove.length} similar pieces from deck`);
        }}
      />

      <DiscoverModal
        isOpen={isDiscoverOpen}
        onClose={() => setIsDiscoverOpen(false)}
        addedBrands={Array.from(new Set(customItems.map((i) => i.brand)))}
        onAddItems={(brand, newItems) => {
          setCustomItems((prev) => {
            const withoutOld = prev.filter((i) => i.brand !== brand);
            return [...newItems, ...withoutOld];
          });
          showToast(`Added ${newItems.length} pieces from ${brand}`);
        }}
      />

      {toast && (
        <div
          role="status"
          style={{
            position: 'fixed',
            top: 74,
            right: 24,
            background: 'var(--ink)',
            color: '#fdfbf7',
            padding: '10px 18px',
            borderRadius: '999px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.76rem',
            boxShadow: 'var(--shadow-card)',
            zIndex: 80,
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
