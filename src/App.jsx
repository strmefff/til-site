import { useEffect, useState } from 'react';
import { T } from './data/content';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Idea from './components/Idea';
import Alphabet from './components/Alphabet';
import Features from './components/Features';
import Demo from './components/Demo';
import How from './components/How';
import Join from './components/Join';
import Footer from './components/Footer';

function initialLang() {
  try {
    const saved = localStorage.getItem('til-lang');
    if (saved === 'en' || saved === 'kk') return saved;
  } catch (e) {}
  return (navigator.language || '').toLowerCase().startsWith('kk') ? 'kk' : 'en';
}

export default function App() {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = T[lang].title;
    try {
      localStorage.setItem('til-lang', lang);
    } catch (e) {}
  }, [lang]);

  const t = T[lang];

  return (
    <>
      <Nav lang={lang} setLang={setLang} t={t} />
      <main>
        <Hero t={t} />
        <Idea t={t} />
        <Alphabet t={t} lang={lang} />
        <Features t={t} />
        <Demo t={t} lang={lang} />
        <How t={t} />
        <Join t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
