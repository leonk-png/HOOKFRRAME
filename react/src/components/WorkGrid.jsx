import { useState } from 'react';
import { WORK_ITEMS } from '../data';

const SIZES = [
  { value: 'full', label: 'Full size' },
  { value: 'feed', label: 'Feed size' },
  { value: 'tiny', label: 'Sidebar size' },
];

const CATEGORIES = [
  'All',
  'Documentary',
  'Sports',
  'Business',
  'Health',
  'Fitness',
  'Food',
  'Education',
  'Books',
];

export function WorkGrid({ onOpenItem }) {
  const [size, setSize] = useState('full');
  const [filter, setFilter] = useState('All');

  const visibleItems =
    filter === 'All' ? WORK_ITEMS : WORK_ITEMS.filter((item) => item.tag === filter);

  return (
    <section id="work" data-size={size}>
      <div className="head">
        <div>
          <h2 className="display">Selected work</h2>
          <p>
            Thumbnails are designed at 1280 × 720 and viewed much smaller. Switch the size to check
            that each idea still reads.
          </p>
        </div>
        <fieldset className="sizes">
          <legend className="mono">Check at</legend>
          <div className="seg" role="radiogroup" aria-label="Thumbnail preview size">
            {SIZES.map((s) => (
              <label key={s.value}>
                <input
                  type="radio"
                  name="size"
                  value={s.value}
                  checked={size === s.value}
                  onChange={() => setSize(s.value)}
                />
                <span>{s.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="filters" role="group" aria-label="Filter thumbnails by niche">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-pill${filter === cat ? ' is-active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid">
        {visibleItems.map((item) => (
          <article className="card" key={item.id}>
            <button
              className="thumb"
              type="button"
              onClick={(e) => onOpenItem(item.id, e.currentTarget, visibleItems)}
              aria-label={item.openLabel}
            >
              <picture>
                <source srcSet={item.webp} type="image/webp" />
                <img
                  src={item.src}
                  alt={item.alt}
                  width="1280"
                  height="720"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <span className="dur">{item.duration}</span>
            </button>
            <div className="meta">
              <h3 className="vtitle">{item.title}</h3>
              <div className="notes">
                <span className="tag mono">{item.tag}</span>
                <p>{item.note}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="hint mono">Duration badges are examples. They show the corner to keep clear.</p>
    </section>
  );
}
