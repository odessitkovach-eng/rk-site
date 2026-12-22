# Сайт Kovach Corporation

- `public/` готовый сайт, его публикует Netlify. Руками не править, кроме `public/kontrol-dzvinkiv/`.
- `src/site.html` исходная страница на 7 языках, `src/privacy.js` политика, `src/analytics.js` аналитика.
- Сборка (нужны Node 22 и Playwright): `node tools/build.js [путь к новой версии страницы]`
- Адрес сайта Netlify вписывает сам (`tools/set-url.js`). После смены домена нужна новая публикация.
