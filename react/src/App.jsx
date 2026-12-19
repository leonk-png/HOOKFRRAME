import { useCallback, useEffect, useRef, useState } from 'react';
import { WORK_ITEMS } from './data';
import { Header } from './components/Header';
import { HeroAnatomy } from './components/HeroAnatomy';
import { WorkGrid } from './components/WorkGrid';
import { ProcessSection } from './components/ProcessSection';
import { TrustSection } from './components/TrustSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { Lightbox } from './components/Lightbox';

function getInitialTheme() {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'light' || attr === 'dark') return attr;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [lightboxState, setLightboxState] = useState({ items: WORK_ITEMS, index: null });
  const openerRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    function onSystemChange() {
      if (!document.documentElement.getAttribute('data-theme')) {
        setTheme(mq.matches ? 'dark' : 'light');
      }
    }
    mq.addEventListener('change', onSystemChange);
    return () => mq.removeEventListener('change', onSystemChange);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll(
      'main section:not(#process), .card, .compare-col, .quote-card, .services li'
    );
    if (prefersReducedMotion || !('IntersectionObserver' in window) || !targets.length) return;

    document.documentElement.classList.add('reveal-ready');
    targets.forEach((el) => {
      el.setAttribute('data-reveal', '');
      const parent = el.parentElement;
      if (
        parent &&
        (parent.classList.contains('grid') ||
          parent.classList.contains('compare') ||
          parent.classList.contains('quotes') ||
          parent.classList.contains('services'))
      ) {
        const idx = Array.prototype.indexOf.call(parent.children, el);
        if (idx > 0) el.style.setProperty('--reveal-delay', `${idx * 65}ms`);
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
    );
    targets.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      document.documentElement.classList.remove('reveal-ready');
    };
  }, []);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('hookframe-theme', next);
    } catch {}
    setTheme(next);
  }

  const openLightbox = useCallback((itemId, triggerEl, visibleItems = WORK_ITEMS) => {
    openerRef.current = triggerEl;
    const idx = visibleItems.findIndex((item) => item.id === itemId);
    setLightboxState({ items: visibleItems, index: idx < 0 ? 0 : idx });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, index: null }));
    openerRef.current?.focus();
  }, []);

  const navigateLightbox = useCallback((delta) => {
    setLightboxState((prev) => {
      if (prev.index === null || !prev.items.length) return prev;
      return {
        ...prev,
        index: (prev.index + delta + prev.items.length) % prev.items.length,
      };
    });
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="page" id="top" inert={lightboxState.index !== null ? '' : undefined}>
        <Header theme={theme} onToggleTheme={toggleTheme} />

        <main id="main">
          <HeroAnatomy />
          <WorkGrid onOpenItem={openLightbox} />
          <ProcessSection />
          <TrustSection />
          <TestimonialsSection />
          <ServicesSection />
          <ContactSection />
        </main>

        <footer>
          <span>© 2026 Hookframe</span>
          <a href="#top">Back to top</a>
        </footer>
      </div>

      <Lightbox
        items={lightboxState.items}
        index={lightboxState.index}
        onClose={closeLightbox}
        onNavigate={navigateLightbox}
      />
    </>
  );
}
