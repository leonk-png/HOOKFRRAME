import { useEffect, useRef, useState } from 'react';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../data';

export function ContactSection() {
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);
  const [title, setTitle] = useState('');
  const [channel, setChannel] = useState('');
  const [niche, setNiche] = useState('Food');
  const [when, setWhen] = useState('');
  const emailRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function handleCopy() {
    function fallback() {
      if (!emailRef.current) return;
      const range = document.createRange();
      range.selectNodeContents(emailRef.current);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
      setStatus('Email selected. Press Ctrl or Cmd + C to copy.');
    }

    try {
      navigator.clipboard.writeText(CONTACT_EMAIL).then(() => {
        setStatus('Email copied.');
        setCopied(true);
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setCopied(false), 2000);
      }, fallback);
    } catch {
      fallback();
    }
  }

  function buildBriefText() {
    return [
      `Video title: ${title.trim() || '[Your video title]'}`,
      `Channel: ${channel.trim() || '[Channel URL]'}`,
      `Niche: ${niche}`,
      `Needed by: ${when.trim() || '[Target date]'}`,
      'Hook / notes: ',
    ].join('\n');
  }

  function handleBriefSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Thumbnail brief: ${title.trim() || 'New thumbnail brief'}`);
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  function handleCopyBrief() {
    try {
      navigator.clipboard.writeText(buildBriefText()).then(() => {
        setStatus('Brief template copied. Paste it into your email or DM.');
      });
    } catch {
      setStatus('Copy failed—use "Send brief in email app" instead.');
    }
  }

  return (
    <section id="contact">
      <div className="contact">
        <h2 className="display">Next upload needs a thumbnail?</h2>
        <p>Fill out a quick brief below or email directly. I reply with a plan and a quote.</p>
        <div className="mail">
          <code ref={emailRef}>{CONTACT_EMAIL}</code>
          <button className="btn primary" type="button" onClick={handleCopy}>
            {copied ? 'Copied!' : 'Copy email'}
          </button>
          <a className="btn" href={`mailto:${CONTACT_EMAIL}`}>
            Open in email app
          </a>
        </div>

        <div className="socials" aria-label="Social links">
          <span className="mono">Or message me on</span>
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.url}
              className="social-link"
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {s.label}
            </a>
          ))}
        </div>

        <form className="brief-form" onSubmit={handleBriefSubmit}>
          <div className="brief-grid">
            <div className="brief-field">
              <label className="mono" htmlFor="brief-title">
                Video title
              </label>
              <input
                id="brief-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. I tried Gordon Ramsay's tofu"
              />
            </div>
            <div className="brief-field">
              <label className="mono" htmlFor="brief-channel">
                Channel URL
              </label>
              <input
                id="brief-channel"
                type="url"
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                placeholder="https://youtube.com/@yourchannel"
              />
            </div>
            <div className="brief-field">
              <label className="mono" htmlFor="brief-niche">
                Niche
              </label>
              <select id="brief-niche" value={niche} onChange={(e) => setNiche(e.target.value)}>
                <option value="Food">Food</option>
                <option value="Education">Education</option>
                <option value="Books">Books</option>
                <option value="Business">Business</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="brief-field">
              <label className="mono" htmlFor="brief-when">
                Needed by
              </label>
              <input
                id="brief-when"
                type="text"
                value={when}
                onChange={(e) => setWhen(e.target.value)}
                placeholder="e.g. Friday · 48 hours"
              />
            </div>
          </div>
          <div className="brief-actions">
            <button className="btn primary" type="submit">
              Send brief in email app
            </button>
            <button className="btn" type="button" onClick={handleCopyBrief}>
              Copy brief template
            </button>
          </div>
        </form>

        <p className="status" role="status" aria-live="polite">
          {status}
        </p>
      </div>
    </section>
  );
}
