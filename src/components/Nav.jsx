import { useEffect, useState } from 'react';
import './Nav.css';

export default function Nav({ lang, setLang, t }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={'nav' + (scrolled ? ' sc' : '')}>
      <div className="wrap nav-in">
        <a className="brand" href="#top" aria-label="til">
          til<b>.</b>
        </a>

        <nav className="links" aria-label="Sections">
          <a href="#letters">{t.nav.letters}</a>
          <a href="#features">{t.nav.features}</a>
          <a href="#demo">{t.nav.demo}</a>
          <a href="#how">{t.nav.how}</a>
        </nav>

        <div className="nav-r">
          <div className="lang" data-l={lang} role="group" aria-label="Language">
            <span className="thumb" />
            <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
            <button aria-pressed={lang === 'kk'} onClick={() => setLang('kk')}>ҚАЗ</button>
          </div>
          <a className="btn ghost sm hide-s" href="#join">{t.nav.join}</a>
        </div>
      </div>
    </header>
  );
}
