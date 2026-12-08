import { useState } from 'react';
import './Join.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Join({ t }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | err | ok

  // Пока только проверка на фронте. Чтобы реально собирать почты,
  // отправьте `email` на ваш бэкенд / Formspree / Google Sheets здесь.
  const submit = () => setStatus(EMAIL_RE.test(email.trim()) ? 'ok' : 'err');

  return (
    <section className="blk" id="join">
      <div className="wrap">
        <h2 className="join-h">{t.join.title}</h2>
        <p className="lead">{t.join.text}</p>

        {status === 'ok' ? (
          <p className="ok fu">{t.join.ok}</p>
        ) : (
          <div>
            <div className="form">
              <input
                className="inp"
                type="email"
                inputMode="email"
                autoComplete="email"
                aria-label="Email"
                placeholder={t.join.ph}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'err') setStatus('idle');
                }}
                onKeyDown={(e) => e.key === 'Enter' && submit()}
              />
              <button className="btn" onClick={submit}>{t.join.btn}</button>
            </div>
            {status === 'err' && <p className="err" role="alert">{t.join.err}</p>}
          </div>
        )}
      </div>
    </section>
  );
}
