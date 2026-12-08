import Morph from './Morph';
import './Hero.css';

export default function Hero({ t }) {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <p className="kicker fu">{t.hero.kicker}</p>

        <Morph />

        <p className="legend fu" style={{ animationDelay: '.7s' }}>
          <i />
          {t.hero.legend}
        </p>

        <div className="hero-foot fu" style={{ animationDelay: '.9s' }}>
          <h1>
            <span>{t.hero.l1}</span>
            <span>{t.hero.l2}</span>
          </h1>
          <div>
            <p className="sub">{t.hero.sub}</p>
            <div className="acts">
              <a className="btn" href="#demo">{t.hero.cta1}</a>
              <a className="link" href="#how">{t.hero.cta2}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
