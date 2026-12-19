import { useEffect, useRef } from 'react';

export function Lightbox({ items, index, onClose, onNavigate }) {
  const closeBtnRef = useRef(null);
  const dialogRef = useRef(null);
  const touchXRef = useRef(null);
  const isOpen = index !== null && items.length > 0;
  const item = isOpen ? items[index] : null;

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onNavigate(-1);
      else if (e.key === 'ArrowRight') onNavigate(1);
      else if (e.key === 'Tab' && dialogRef.current) {
        const buttons = dialogRef.current.querySelectorAll('button');
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onNavigate]);

  if (!isOpen || !item) return null;

  return (
    <div
      className="lb"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Thumbnail preview"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        if (e.touches.length === 1) touchXRef.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchXRef.current === null || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchXRef.current;
        touchXRef.current = null;
        if (Math.abs(dx) > 48) onNavigate(dx > 0 ? -1 : 1);
      }}
    >
      <figure>
        <picture>
          <source srcSet={item.webp} type="image/webp" />
          <img src={item.src} alt={item.alt} />
        </picture>
        <figcaption>
          <div className="lb-meta">
            <strong>{item.title}</strong>
            <div className="lb-badges">
              <span className="lb-tag mono">{item.tag}</span>
              <span className="lb-stat mono">{item.stat}</span>
              <span className="lb-count mono">
                {index + 1} / {items.length}
              </span>
            </div>
          </div>
          <span>{item.note}</span>
        </figcaption>
      </figure>
      <div className="lb-bar">
        <button type="button" onClick={() => onNavigate(-1)} aria-label="Previous thumbnail">
          ‹ Prev
        </button>
        <button type="button" ref={closeBtnRef} onClick={onClose}>
          Close
        </button>
        <button type="button" onClick={() => onNavigate(1)} aria-label="Next thumbnail">
          Next ›
        </button>
      </div>
    </div>
  );
}
