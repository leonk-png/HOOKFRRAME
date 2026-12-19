import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { PROCESS_STEPS } from '../data';

function StepVisual({ index }) {
  if (index === 0) {
    return (
      <div className="bp-visual">
        <div className="bp-dash">
          <div className="bp-dash-card">
            <img
              src="/img/work-1.jpg"
              alt="Competitor comparison thumbnail study"
              loading="lazy"
              decoding="async"
            />
            <span>Ref A</span>
          </div>
          <div className="bp-dash-card">
            <img
              src="/img/work-3.jpg"
              alt="Niche pattern thumbnail study"
              loading="lazy"
              decoding="async"
            />
            <span>Ref B</span>
          </div>
          <div className="bp-dash-bar">
            <span>Audience CTR Gap</span>
            <b>+3.1% Target</b>
          </div>
        </div>
        <span className="bp-float" style={{ top: 8, right: 8 }}>
          <span className="bp-float-dot" />
          Niche Audit
        </span>
        <div className="bp-hover-detail">{PROCESS_STEPS[0].hoverDetail}</div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="bp-visual">
        <div className="bp-mood">
          <div className="bp-mood-main">
            <img
              src="/img/work-2.jpg"
              alt="Storytelling thumbnail concept moodboard"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="bp-sketches">
            <div className="bp-sketch is-picked">
              <span>Layout A</span>
              <span>★</span>
            </div>
            <div className="bp-sketch">
              <span>Layout B</span>
              <span>—</span>
            </div>
            <div className="bp-sketch">
              <span>Layout C</span>
              <span>—</span>
            </div>
          </div>
        </div>
        <span className="bp-float" style={{ top: 8, left: 8 }}>
          <span className="bp-float-dot" />3 Concepts
        </span>
        <div className="bp-hover-detail">{PROCESS_STEPS[1].hoverDetail}</div>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className="bp-visual">
        <div className="bp-ps">
          <img
            src="/img/work-4.jpg"
            alt="Final color-graded thumbnail composition"
            loading="lazy"
            decoding="async"
          />
          <div className="bp-ps-split" aria-hidden="true">
            <img src="/img/work-4.jpg" alt="" />
          </div>
          <div className="bp-ps-layers">
            <span>Cutout</span>
            <span>Grade</span>
            <span>Type</span>
          </div>
        </div>
        <span className="bp-float" style={{ top: 8, right: 8 }}>
          <span className="bp-float-dot" />
          PSD + AI
        </span>
        <div className="bp-hover-detail">{PROCESS_STEPS[2].hoverDetail}</div>
      </div>
    );
  }

  return (
    <div className="bp-visual">
      <div className="bp-deliver">
        <img
          src="/img/work-1.jpg"
          alt="Approved final thumbnail ready to publish"
          loading="lazy"
          decoding="async"
        />
        <span className="bp-float is-ok" style={{ top: 8, left: 8 }}>
          <span className="bp-float-dot" />
          Approved · 1280×720
        </span>
        <div className="bp-feedback-pin">“Ready for upload ✓”</div>
      </div>
      <div className="bp-hover-detail">{PROCESS_STEPS[3].hoverDetail}</div>
    </div>
  );
}

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'end 65%'],
  });
  const scrollWidth = useTransform(scrollYProgress, [0, 1], ['25%', '100%']);

  function handleMouseMove(e) {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }

  return (
    <section id="process" className="bp-section" ref={sectionRef}>
      <motion.div
        className="bp-head"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="bp-eyebrow mono">How I Work</span>
        <h2 className="display">The Thumbnail Blueprint</h2>
        <p>
          My YouTube thumbnail design process combines audience research, visual storytelling and
          Photoshop + AI design to create thumbnails that earn the click.
        </p>
      </motion.div>

      <div className="bp-rail" aria-label="Blueprint stages">
        <div className="bp-track">
          <motion.div
            className="bp-progress"
            style={
              shouldReduceMotion
                ? { width: `${(activeIndex + 1) * 25}%` }
                : { width: scrollWidth }
            }
          />
        </div>
        <div className="bp-nodes" role="tablist" aria-label="Process steps">
          {PROCESS_STEPS.map((s, idx) => {
            const active = activeIndex === idx;
            return (
              <button
                key={s.step}
                type="button"
                role="tab"
                aria-selected={active}
                className={`bp-node${active ? ' is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="bp-node-num">{s.step}</span>
                <span className="bp-node-title">{s.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ol className="bp-timeline">
        {PROCESS_STEPS.map((s, idx) => {
          const active = activeIndex === idx;
          return (
            <motion.li
              key={s.step}
              className={`bp-step${active ? ' is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              onMouseMove={handleMouseMove}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="bp-step-top">
                <span className="bp-num">{s.step}</span>
                <span className="bp-stage-tag mono">{s.tag}</span>
              </div>
              <StepVisual index={idx} />
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
