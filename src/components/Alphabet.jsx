import { useState } from 'react';
import { LETTERS } from '../data/content';
import { useInView } from '../hooks/useInView';
import './Alphabet.css';

// Подчёркивает золотом нужную букву внутри слова
const markWord = (word, letter) =>
  [...word].map((c, i) => (
    <span key={i} className={c.toLowerCase() === letter ? 'u' : ''}>{c}</span>
  ));

export default function Alphabet({ t, lang }) {
  const [active, setActive] = useState(2); // Қ по умолчанию
  const [ref, seen] = useInView({ threshold: 0.25 });
  const L = LETTERS[active];

  return (
    <section className="blk" id="letters">
      <div className="wrap">
        <h2 className="h2">{t.alpha.title}</h2>
        <p className="lead">{t.alpha.text}</p>

        <div className={'alpha' + (seen ? ' in' : '')} ref={ref}>
          {LETTERS.map((x, i) => (
            <button
              key={x.u}
              className="ab"
              style={{ '--i': i }}
              aria-pressed={i === active}
              aria-label={x.u + ' ' + x.l}
              onClick={() => setActive(i)}
            >
              {x.u}
            </button>
          ))}
        </div>

        <div className="apanel">
          <div className="big-l fu" key={'b' + active} aria-hidden="true">
            {L.u}{'\u00A0'}{L.l}
          </div>
          <div className="fu" key={'d' + active} style={{ animationDelay: '.12s' }}>
            <div className="k">{t.alpha.sound}</div>
            <p className="v mb">{L[lang]}</p>
            <div className="k">{t.alpha.word}</div>
            <p className="v">
              {markWord(L.w, L.l)} <span className="g">— {L.g}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
