import { TRUST_COMPARISON } from '../data';

export function TrustSection() {
  return (
    <section id="trust">
      <div className="head">
        <div>
          <h2 className="display">Why Creators Trust Me</h2>
          <p>
            You focus on making great videos. I design thumbnails that turn impressions into views
            and raise your click-through rate (CTR).
          </p>
        </div>
      </div>
      <div className="compare">
        <div className="compare-col">
          <h3>Typical Designers</h3>
          <ul className="compare-list">
            {TRUST_COMPARISON.typical.map((item) => (
              <li key={item}>
                <span className="compare-mark" aria-hidden="true">
                  ×
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="compare-col featured">
          <h3>Working With Me</h3>
          <ul className="compare-list">
            {TRUST_COMPARISON.workingWithMe.map((item) => (
              <li key={item}>
                <span className="compare-mark" aria-hidden="true">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
