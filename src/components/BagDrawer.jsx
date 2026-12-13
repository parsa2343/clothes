import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, ShoppingBag, Trash2, X } from 'lucide-react';

export default function BagDrawer({
  isOpen,
  onClose,
  savedItems,
  getSizeForItem,
  onRemoveSaved,
  onClearSaved,
}) {
  const [copiedBrand, setCopiedBrand] = useState(null);

  if (!isOpen) return null;

  // Group saved items under their respective brands
  const brandGroups = Object.values(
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

  const totalCad = savedItems.reduce((sum, item) => sum + item.priceCad, 0);

  const handleCopyBrandList = (group) => {
    const text = group.items
      .map((i) => `• ${i.name} (Size ${getSizeForItem(i)}) — $${i.priceCad} CAD`)
      .join('\n');
    navigator.clipboard?.writeText(`${group.brand} Saved Items:\n${text}`);
    setCopiedBrand(group.brand);
    setTimeout(() => setCopiedBrand(null), 1800);
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h2>Brand Cart ({savedItems.length})</h2>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
              Categorized by brand · Ready to shop
            </span>
          </div>
          <button
            type="button"
            className="ctrl-btn sm"
            onClick={onClose}
            aria-label="Close brand cart"
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {brandGroups.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 16px', color: 'var(--ink-muted)' }}>
              <ShoppingBag size={36} style={{ marginBottom: 12, opacity: 0.5 }} />
              <p>Your brand cart is empty. Swipe right on pieces you like to group them by brand.</p>
            </div>
          ) : (
            brandGroups.map((group) => (
              <div
                key={group.brand}
                style={{
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                  <div>
                    <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', display: 'block', lineHeight: 1.1 }}>
                      {group.brand}
                    </strong>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <MapPin size={10} />
                      {group.isCanadian ? `🍁 ${group.origin}` : group.origin}
                    </span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 500 }}>
                    ${group.subtotal} CAD
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {group.items.map((item) => (
                    <div key={item.id} className="bag-item" style={{ paddingBottom: '10px' }}>
                      <img src={item.image} alt={item.name} style={{ width: 56, height: 72 }} />
                      <div className="bag-item-info">
                        <strong style={{ fontSize: '0.86rem' }}>{item.name}</strong>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                          Size: {getSizeForItem(item)} · ${item.priceCad} CAD
                        </span>
                        <div style={{ display: 'flex', gap: '12px', marginTop: '4px', alignItems: 'center' }}>
                          <a
                            href={item.brandUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="info-link"
                            style={{ fontSize: '0.72rem' }}
                          >
                            View Piece <ExternalLink size={10} />
                          </a>
                          <button
                            type="button"
                            onClick={() => onRemoveSaved(item.id)}
                            style={{ color: 'var(--maple)', fontSize: '0.72rem', display: 'inline-flex', alignItems: 'center', gap: 3 }}
                          >
                            <Trash2 size={11} /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <a
                    href={group.brandUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ padding: '9px 12px', fontSize: '0.8rem', flex: 1 }}
                  >
                    Shop {group.brand} ({group.items.length}) <ExternalLink size={13} />
                  </a>
                  <button
                    type="button"
                    className="ctrl-btn sm"
                    title="Copy item names & sizes for this brand"
                    onClick={() => handleCopyBrandList(group)}
                  >
                    {copiedBrand === group.brand ? <Check size={15} color="#2c4a3e" /> : <Copy size={15} />}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {savedItems.length > 0 && (
          <div className="drawer-footer">
            <div className="summary-row">
              <span>Brands in Cart</span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>{brandGroups.length}</span>
            </div>
            <div className="summary-row total">
              <span>Total Saved Value</span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>${totalCad} CAD</span>
            </div>
            <button type="button" className="btn-outline" onClick={onClearSaved}>
              Clear All Saved Items
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
