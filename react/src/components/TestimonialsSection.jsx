import { TESTIMONIALS } from '../data';

export function TestimonialsSection() {
  return (
    <section id="testimonials">
      <div className="head">
        <div>
          <p className="mono" style={{ color: 'var(--accent)', marginBottom: 8 }}>
            Testimonials
          </p>
          <h2 className="display">Trusted by Creators</h2>
        </div>
      </div>
      <div className="quotes">
        {TESTIMONIALS.map((t) => (
          <figure className="quote-card" key={t.author}>
            <blockquote>{t.quote}</blockquote>
            <figcaption className="quote-meta">
              <div className="quote-author">
                <strong>{t.author}</strong>
                <span>
                  <a href={t.url} target="_blank" rel="noopener noreferrer">
                    {t.handle}
                  </a>
                </span>
              </div>
              <span className="quote-stat mono">{t.stat}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
