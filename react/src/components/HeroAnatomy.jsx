import { useState } from 'react';
import { ANATOMY_ZONES } from '../data';

export function HeroAnatomy() {
  const [highlight, setHighlight] = useState('');

  return (
    <div className="hero">
      <div>
        <h1 className="display">
          Thumbnails that win the <em>click.</em>
        </h1>
        <p className="lead">
          I design YouTube thumbnails for creators in food, learning, books and business. Each one
          is built to be understood in under a second, at the size people actually see it.
        </p>
        <div className="cta">
          <a className="btn primary" href="#work">
            See the work
          </a>
          <a className="btn" href="#contact">
            Get a quote
          </a>
        </div>
      </div>

      <figure className="anatomy" data-highlight={highlight || undefined}>
        <div className="frame">
          <picture>
            <source srcSet="/img/work-2.webp" type="image/webp" />
            <img
              src="/img/work-2.jpg"
              alt="A thumbnail with a smiling presenter, a hand-drawn curve and the words Addicting Storytelling, marked with three labelled zones"
              width="1280"
              height="720"
              fetchPriority="high"
            />
          </picture>
          {ANATOMY_ZONES.map((z) => (
            <div
              key={z.id}
              className={`zone ${z.id}`}
              onMouseEnter={() => setHighlight(z.id)}
              onMouseLeave={() => setHighlight('')}
            >
              <b>{z.code}</b>
            </div>
          ))}
        </div>
        <ul className="legend">
          {ANATOMY_ZONES.map((z) => (
            <li
              key={z.id}
              className={highlight === z.id ? 'is-active' : undefined}
              onMouseEnter={() => setHighlight(z.id)}
              onMouseLeave={() => setHighlight('')}
            >
              <b>{z.code}</b>
              <span>
                <strong>{z.label}</strong> {z.detail}
              </span>
            </li>
          ))}
        </ul>
        <p className="spec mono">1280 × 720 px · 16:9</p>
      </figure>
    </div>
  );
}
