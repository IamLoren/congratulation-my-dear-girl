# З Днем народження, Олено

Теплий React-сайт-привітання з музикою, ротацією текстів і зображень та жартівливим тестом (результат завжди один: «Ти фантастична дівчинка»).

## Локальний запуск

```bash
npm install
npm run dev
```

## Заміна фото та музики

| Що | Куди покласти |
| --- | --- |
| Слайди галереї | `public/images/slide-1.svg` … `slide-5.svg` (можна замінити на `.jpg` / `.png` і оновити шляхи в `src/data/greetings.ts`) |
| Музика | `public/music/satie-gymnopedie-no1.ogg` — Еріка Саті «Gymnopédie No.1» (суспільне надбання, запис Robin Alciatore / musopen.org, взято з Wikimedia Commons). Щоб замінити — покладіть свій файл і оновіть шлях у `MusicPlayer.tsx`. Формат `.ogg` не відтворюється в Safari/iOS — для повної сумісності конвертуйте додатково в `.mp3` |
| Тексти | `src/data/*.ts` |

## Деплой на GitHub Pages

1. Створіть репозиторій з назвою `congratulation-my-dear-girl` (або змініть `base` у `vite.config.ts` під свою назву).
2. Запушіть код у `main`.
3. Виконайте:

```bash
npm run deploy
```

4. У налаштуваннях репозиторію: **Settings → Pages → Source → gh-pages branch**.

Сайт буде за адресою:
`https://<username>.github.io/congratulation-my-dear-girl/`
