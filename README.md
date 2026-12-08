# til. — Digital Language Platform for English and Kazakh

Одностраничный сайт проекта **Digital Language Platform for English and Kazakh in International Communication**.
React 18 + Vite, чистый CSS, без UI-библиотек.

## Запуск

```bash
npm install
npm run dev        # http://localhost:5173
```

Сборка и предпросмотр:

```bash
npm run build      # результат в dist/
npm run preview
```

Нужен Node.js 18+.

## Структура

```
src/
  data/content.js      все тексты (EN / KK), слова для hero, буквы, фразы демо
  components/          Nav, Hero (+Morph), Idea, Alphabet, Features, Demo, How, Join, Footer
                       у каждого компонента рядом свой .css
  hooks/useInView.js   срабатывает, когда блок впервые попал в экран
  styles/tokens.css    цвета, светлая/тёмная тема
  styles/base.css      типографика, кнопки, keyframes
```

## Что где менять

- **Название и тексты** — `src/data/content.js` (название «til.» — заглушка; также в `Nav.jsx`, `Footer.jsx`, `index.html`).
- **Цвета** — `src/styles/tokens.css`.
- **Слова в hero** — массив `WORDS` в `content.js` (держите слова короткими, чтобы крупный шрифт помещался на телефоне).
- **Форма «Join the pilot»** — `src/components/Join.jsx`: сейчас только проверка email на фронте.

## Публикация

Подойдёт любой статический хостинг (Vercel, Netlify, GitHub Pages, Cloudflare Pages):
команда сборки `npm run build`, папка публикации `dist`.
