import './Features.css';

export default function Features({ t }) {
  return (
    <section className="blk" id="features">
      <div className="wrap">
        <h2 className="h2">{t.features.title}</h2>
        <div className="rows">
          {t.features.items.map(([title, text], i) => (
            <div className="row" key={i}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
