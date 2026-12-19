export function Header({ theme, onToggleTheme }) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  return (
    <header className="top">
      <a className="brand" href="#top">
        <span className="mark" aria-hidden="true" />
        Hookframe
      </a>
      <div className="top-right">
        <nav className="nav" aria-label="Main">
          <a href="#work">Work</a>
          <a href="#process">Process</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          className="theme-btn"
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${nextTheme} theme`}
        >
          <span className="theme-dot" aria-hidden="true" />
          <span>{nextTheme === 'light' ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </header>
  );
}
