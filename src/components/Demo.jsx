import { useState } from 'react';
import { DEMO, NAME } from '../data/content';
import { Arrows } from './Icons';
import './Demo.css';

export default function Demo({ t, lang }) {
  const [ctxIndex, setCtxIndex] = useState(0);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [reversed, setReversed] = useState(false);

  const ctx = DEMO[ctxIndex];
  const phrase = ctx.items[phraseIndex];
  const from = reversed ? 'kk' : 'en';
  const to = reversed ? 'en' : 'kk';

  const pick = (k) => {
    setCtxIndex(k);
    setPhraseIndex(0);
  };
  const next = () => setPhraseIndex((x) => (x + 1) % ctx.items.length);

  return (
    <section className="blk" id="demo">
      <div className="wrap demo">
        <div>
          <h2 className="h2">{t.demo.title}</h2>
          <p className="lead">{t.demo.text}</p>
          <div className="tabs" role="tablist">
            {DEMO.map((_, k) => (
              <button key={k} className="tab" role="tab" aria-selected={k === ctxIndex} onClick={() => pick(k)}>
                {t.demo.tabs[k]}
              </button>
            ))}
          </div>
        </div>

        <div className="stage">
          <div className="dir">
            <span>{NAME[from]} → {NAME[to]}</span>
            <button
              className={'swap' + (reversed ? ' flip' : '')}
              onClick={() => setReversed(!reversed)}
              aria-label={t.demo.swap}
              title={t.demo.swap}
            >
              <Arrows />
            </button>
          </div>

          <div key={ctxIndex + '-' + phraseIndex + '-' + reversed}>
            <div className="fu">
              <div className="lab">{NAME[from]}</div>
              <p className={'ltx ' + from}>{phrase[from]}</p>
            </div>
            <div className="hr" />
            <div className="fu" style={{ animationDelay: '.3s' }}>
              <div className="lab">{NAME[to]}</div>
              <p className={'ltx ' + to}>{phrase[to]}</p>
            </div>
          </div>

          <div className="meta">
            <span>{t.demo.tone}: {ctx.tone[lang]}</span>
            <button className="next" onClick={next}>{t.demo.next}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
