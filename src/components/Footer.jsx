import './Footer.css';

export default function Footer({ t }) {
  return (
    <footer>
      <div className="wrap foot">
        <p className="foot-demo">
          {t.footer.demo} <strong>{t.footer.topic}</strong>
        </p>
        <p className="foot-copy">© 2026 til.</p>
      </div>
    </footer>
  );
}
