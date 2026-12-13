import { useRef, useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';

export default function SwipeCard({ item, isFront, onSwipe }) {
  const cardRef = useRef(null);
  const startPos = useRef({ x: 0, y: 0 });
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const [exiting, setExiting] = useState(null);

  const handlePointerDown = (e) => {
    if (!isFront || exiting) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startPos.current = { x: e.clientX, y: e.clientY };
    setDrag({ x: 0, y: 0, active: true });
  };

  const handlePointerMove = (e) => {
    if (!drag.active || !isFront || exiting) return;
    const dx = e.clientX - startPos.current.x;
    const dy = (e.clientY - startPos.current.y) * 0.25;
    setDrag({ x: dx, y: dy, active: true });
  };

  const handlePointerUp = () => {
    if (!drag.active || !isFront || exiting) return;
    const threshold = 110;
    if (drag.x > threshold) {
      triggerExit('right');
    } else if (drag.x < -threshold) {
      triggerExit('left');
    } else {
      setDrag({ x: 0, y: 0, active: false });
    }
  };

  const triggerExit = (dir) => {
    setExiting(dir);
    setDrag({ x: dir === 'right' ? 520 : -520, y: 24, active: false });
    setTimeout(() => {
      onSwipe(dir === 'right' ? 'like' : 'pass', item);
    }, 220);
  };

  const rotate = drag.x * 0.045;
  const likeOpacity = Math.min(Math.max((drag.x - 24) / 90, 0), 1);
  const passOpacity = Math.min(Math.max((-drag.x - 24) / 90, 0), 1);

  const style = isFront
    ? {
        transform: `translate3d(${drag.x}px, ${drag.y}px, 0) rotate(${rotate}deg)`,
        transition: drag.active ? 'none' : 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
      }
    : undefined;

  return (
    <article
      ref={cardRef}
      className={`swipe-card ${isFront ? 'is-front' : 'is-back'}`}
      style={style}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {isFront && likeOpacity > 0.05 && (
        <div className="swipe-stamp like" style={{ opacity: likeOpacity }}>
          SAVE
        </div>
      )}
      {isFront && passOpacity > 0.05 && (
        <div className="swipe-stamp pass" style={{ opacity: passOpacity }}>
          PASS
        </div>
      )}

      <div className="card-media">
        <img src={item.image} alt={`${item.brand} ${item.name}`} loading="eager" />
        <div className="card-badges-top">
          <span className={`origin-badge ${item.isCanadian ? 'canadian' : ''}`}>
            <MapPin size={11} />
            {item.isCanadian ? `🍁 ${item.origin}` : item.origin}
          </span>
          <span className="price-badge">${item.priceCad} CAD</span>
        </div>
      </div>

      <div className="card-body">
        <div>
          <div className="card-brand-row">
            <span className="card-brand">{item.brand}</span>
            <span className="card-category">{item.category}</span>
          </div>
          <h2 className="card-title">{item.name}</h2>
        </div>

        <p className="card-fit">{item.fitNote}</p>

        <div className="card-tags">
          {item.styles.map((s) => (
            <span key={s} className="style-tag">
              {s}
            </span>
          ))}
        </div>

        <div className="card-footer-row">
          <span>Sizes: {item.sizes.join(' / ')}</span>
          <a
            href={item.brandUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="info-link"
            onPointerDown={(e) => e.stopPropagation()}
          >
            Brand Store <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </article>
  );
}
