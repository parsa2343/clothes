import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Check, X } from 'lucide-react';

export default function RemoveSimilarModal({
  isOpen,
  onClose,
  anchorItem,
  deckItems,
  onConfirmRemove,
}) {
  const [matchBrand, setMatchBrand] = useState(true);
  const [matchCategory, setMatchCategory] = useState(true);
  const [matchStyle, setMatchStyle] = useState(false);
  const [excludedIds, setExcludedIds] = useState([]);

  useEffect(() => {
    if (isOpen) {
      setMatchBrand(true);
      setMatchCategory(true);
      setMatchStyle(false);
      setExcludedIds([]);
    }
  }, [isOpen, anchorItem?.id]);

  const matchingItems = useMemo(() => {
    if (!anchorItem) return [];
    return deckItems.filter((item) => {
      if (item.id === anchorItem.id) return true;
      const brandOk = matchBrand ? item.brand === anchorItem.brand : true;
      const catOk = matchCategory ? item.category === anchorItem.category : true;
      const styleOk = matchStyle
        ? item.styles.some((s) => anchorItem.styles.includes(s))
        : true;
      if (!matchBrand && !matchCategory && !matchStyle) return false;
      return brandOk && catOk && styleOk;
    });
  }, [anchorItem, deckItems, matchBrand, matchCategory, matchStyle]);

  const finalToRemove = useMemo(() => {
    const excl = new Set(excludedIds);
    return matchingItems.filter((i) => !excl.has(i.id));
  }, [matchingItems, excludedIds]);

  if (!isOpen || !anchorItem) return null;

  const toggleKeep = (id) => {
    setExcludedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h2>Remove Similar Pieces</h2>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
              Review the list below before confirming
            </span>
          </div>
          <button type="button" className="ctrl-btn sm" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          <div
            style={{
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-sm)',
              padding: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <span className="spec-key">Match Criteria (based on {anchorItem.name})</span>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.84rem' }}>
              <input
                type="checkbox"
                checked={matchBrand}
                onChange={(e) => setMatchBrand(e.target.checked)}
              />
              Same Brand: <strong>{anchorItem.brand}</strong>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.84rem' }}>
              <input
                type="checkbox"
                checked={matchCategory}
                onChange={(e) => setMatchCategory(e.target.checked)}
              />
              Same Type: <strong>{anchorItem.category}</strong>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.84rem' }}>
              <input
                type="checkbox"
                checked={matchStyle}
                onChange={(e) => setMatchStyle(e.target.checked)}
              />
              Shared Style: <strong>{anchorItem.styles.join(', ')}</strong>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="spec-key">
              Items to Remove ({finalToRemove.length} of {matchingItems.length})
            </span>
            <span style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
              Tap an item to keep it
            </span>
          </div>

          {matchingItems.length === 0 ? (
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', padding: '16px 0' }}>
              Select at least one match criterion above to preview similar pieces.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {matchingItems.slice(0, 80).map((item) => {
                const isKept = excludedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleKeep(item.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '8px 10px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border)',
                      background: isKept ? 'var(--bg)' : 'rgba(158, 59, 43, 0.06)',
                      opacity: isKept ? 0.55 : 1,
                      textAlign: 'left',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: 42, height: 54, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <strong
                        style={{
                          fontSize: '0.82rem',
                          display: 'block',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.name}
                      </strong>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--ink-muted)' }}>
                        {item.brand} · {item.category} · ${item.priceCad}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        color: isKept ? 'var(--accent)' : 'var(--maple)',
                        fontWeight: 600,
                      }}
                    >
                      {isKept ? 'KEEP' : 'REMOVE'}
                    </span>
                  </button>
                );
              })}
              {matchingItems.length > 80 && (
                <p style={{ fontSize: '0.75rem', color: 'var(--ink-muted)', textAlign: 'center' }}>
                  + {matchingItems.length - 80} more matching items
                </p>
              )}
            </div>
          )}
        </div>

        <div className="drawer-footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
            <AlertTriangle size={14} color="#9e3b2b" />
            <span>Removes {finalToRemove.length} pieces from your swipe deck.</span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button type="button" className="btn-outline" style={{ width: '40%' }} onClick={onClose}>
              Cancel
            </button>
            <button
              type="button"
              id="confirm-remove-similar-btn"
              className="btn-primary"
              style={{ background: 'var(--maple)' }}
              disabled={finalToRemove.length === 0}
              onClick={() => {
                onConfirmRemove(finalToRemove.map((i) => i.id));
                onClose();
              }}
            >
              <Check size={15} /> Confirm Remove ({finalToRemove.length})
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
