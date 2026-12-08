import './How.css';

export default function How({ t }) {
  return (
    <section className="blk" id="how">
      <div className="wrap">
        <h2 className="h2">{t.how.title}</h2>
        <div className="steps">
          {t.how.steps.map(([title, text], i) => (
            <div className="step" key={i}>
              <div className="stepn">{i + 1}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
