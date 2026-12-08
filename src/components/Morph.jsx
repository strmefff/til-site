import { useEffect, useState } from 'react';
import { WORDS, UNIQ, NAME } from '../data/content';

// Главный момент hero: слово «переворачивается» по буквам между английским и казахским.
// Буквы, добавленные для казахских звуков, подчёркиваются золотом.
export default function Morph() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % (WORDS.length * 2)), 2600);
    return () => clearInterval(id);
  }, []);

  const kk = step % 2 === 1;
  const word = WORDS[step >> 1][kk ? 1 : 0];

  return (
    <div className={'morph fu' + (kk ? ' kk' : '')} style={{ animationDelay: '.15s' }} aria-hidden="true">
      <span className="lg" key={'l' + step}>{kk ? NAME.kk : NAME.en}</span>
      <div className="mw" key={step}>
        {[...word].map((c, i) => (
          <span
            key={i}
            className={'ch' + (kk && UNIQ.includes(c.toLowerCase()) ? ' u' : '')}
            style={{ animationDelay: i * 55 + 'ms' }}
          >
            {c === ' ' ? '\u00A0' : c}
          </span>
        ))}
      </div>
    </div>
  );
}
