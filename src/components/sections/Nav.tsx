export function Nav() {
  return (
    <header className="portfolio-header" id="top">
      <nav aria-label="Main navigation" className="portfolio-nav">
        <a href="#top">Katherine Wong</a>
        <div className="flex items-center gap-[clamp(1rem,2.5vw,2.5rem)]">
          <a href="#work">Work</a>
          <a href="#about">About</a>
        </div>
      </nav>
    </header>
  );
}
