// Политика конфиденциальности от имени физического лица. Юрист её не проверял.
const CONTACTS = 'Telegram <a href="https://t.me/kovach_rodion">@kovach_rodion</a>, <a href="tel:+380985026893">+380 98 502 68 93</a>';

const P = {
  uk: {
    title: 'Політика конфіденційності',
    lead: 'Коротко: ви залишаєте контакт, щоб ми з вами зв’язалися. Ми не продаємо ваші дані й видалимо їх на ваше прохання.',
    updated: 'Оновлено 22 грудня 2026 року.',
    parts: [
      ['Хто відповідає за дані', `<p>Володілець даних: фізична особа Родіон Ковач, Одеса, Україна. Kovach Corporation це назва його проєкту. Зв’язок: ${CONTACTS}.</p>`],
      ['Які дані ми отримуємо', `<ul><li><b>Заявка:</b> телефон або Telegram, а також ім’я й опис задачі, якщо ви їх вкажете.</li><li><b>Відгук:</b> компанія, сфера, ім’я, посада, текст і контакт. Контакт не публікуємо.</li><li><b>Разом із формою:</b> адреса й мова сторінки, сайт, з якого ви прийшли, і рекламні мітки з посилання.</li><li><b>Автоматично:</b> IP-адреса, тип браузера й час запиту. Їх бачать хостинг сайту та наш сервер, який приймає форми й віддає сторінці курс валют і відгуки.</li></ul>`],
      ['Навіщо', `<p>Щоб відповісти на вашу заявку, провести аудит або розрахувати ціну, а відгук показати на сайті після перевірки. Підстава: ваша згода, яку ви даєте позначкою у формі, та ваш запит на послугу. Технічні дані потрібні, щоб сайт працював і був захищений.</p>`],
      ['Хто ще бачить дані', `<ul><li><b>Telegram:</b> туди надходять повідомлення про заявки й відгуки.</li><li><b>Наш сервер автоматизації n8n:</b> приймає форми та зберігає заявки й відгуки.</li><li><b>Netlify (США):</b> хостинг сайту.</li></ul><p>Ці сервіси можуть обробляти дані за межами України та ЄС.</p>`],
      ['Скільки зберігаємо', `<p>Заявки: до 12 місяців після останнього контакту, якщо ми не почали працювати разом. Відгуки: доки вони на сайті або доки ви не попросите їх прибрати.</p>`],
      ['Cookies і пам’ять браузера', `<p>Cookie <code>nf_lang</code> пам’ятає обрану мову 1 рік. У пам’яті браузера зберігається останній курс валют для калькулятора. Це потрібно для роботи сайту.</p>`],
      ['Ваші права', `<p>Ви можете дізнатися, які ваші дані ми маємо, отримати копію, виправити або видалити їх, обмежити обробку, заперечити проти неї чи відкликати згоду. Просто напишіть нам, відповімо протягом 30 днів. Відкликання не впливає на те, що було зроблено раніше.</p><p>Скаргу можна подати Уповноваженому Верховної Ради України з прав людини, а в ЄС до органу із захисту даних вашої країни.</p>`],
    ],
    ga: `<p>Лише з вашої згоди ми вмикаємо <b>Google Analytics 4</b> (Google). Він показує, звідки приходять відвідувачі та як користуються сайтом: перегляди, кліки, які розділи ви дивилися й скільки секунд, на якому полі залишили форму, тип пристрою, приблизне місце. Cookies <code>_ga</code> і <code>_ga_…</code> діють до 180 днів. <a href="https://policies.google.com/technologies/partner-sites">Як Google використовує дані</a>.</p>`,
    clarity: `<p>Лише з вашої згоди ми вмикаємо <b>Microsoft Clarity</b>. Він записує, як користуються сторінкою: кліки, прокручування, рухи, теплові карти. Microsoft отримує ці дані, щоб ми покращували сайт, і може використовувати їх для своїх сервісів, зокрема Microsoft Advertising. Cookies Clarity, зокрема <code>_clck</code> і <code>_clsk</code>, діють до 1 року. <a href="https://privacy.microsoft.com/en-us/privacystatement">Заява Microsoft про конфіденційність</a>.</p>`,
    choice: `<p>Те, що ви пишете у формах, до цих сервісів не передається. Відмова не впливає на роботу сайту, а змінити вибір можна будь-коли за посиланням «Cookies» унизу головної сторінки. Ваша відповідь зберігається в браузері 180 днів, джерело першого переходу 90 днів.</p>`,
    ads: `<p>Лише з вашої окремої згоди для реклами у Facebook та Instagram працює <b>Meta Pixel</b>. Він повідомляє Meta про перегляд сторінки, факт заявки та натискання на Telegram, але не передає номери й тексти. Cookies <code>_fbp</code> і <code>_fbc</code> діють до 90 днів.</p>`,
  },
  en: {
    title: 'Privacy policy',
    lead: 'In short: you leave a contact so we can get back to you. We do not sell your data, and we delete it if you ask.',
    updated: 'Updated 22 December 2026.',
    parts: [
      ['Who is responsible for your data', `<p>Data controller: Rodion Kovach, an individual based in Odesa, Ukraine. Kovach Corporation is the name of his project. Contact: ${CONTACTS}.</p>`],
      ['What we receive', `<ul><li><b>Request:</b> your phone number or Telegram, plus your name and a description of the task if you add them.</li><li><b>Review:</b> company, industry, name, role, text and contact. We do not publish the contact.</li><li><b>Sent with a form:</b> page address and language, the site you came from and campaign tags from the link.</li><li><b>Automatically:</b> IP address, browser type and time of the request. The site host sees them, and so does our server, which receives the forms and supplies exchange rates and reviews to the page.</li></ul>`],
      ['Why', `<p>To answer your request, run the audit or estimate a price, and to show your review on the site after we check it. Legal basis: the consent you give by ticking the box in the form, and your request for a service. Technical data keeps the site running and secure.</p>`],
      ['Who else sees the data', `<ul><li><b>Telegram:</b> delivers request and review notifications to us.</li><li><b>Our n8n automation server:</b> receives the forms and stores requests and reviews.</li><li><b>Netlify (USA):</b> site hosting.</li></ul><p>These services may process data outside Ukraine and the EU.</p>`],
      ['How long we keep it', `<p>Requests: up to 12 months after the last contact if we do not start working together. Reviews: while they are on the site or until you ask us to remove them.</p>`],
      ['Cookies and browser storage', `<p>The <code>nf_lang</code> cookie remembers the language you chose for 1 year. Browser storage keeps the latest exchange rate for the calculator. The site needs both to work.</p>`],
      ['Your rights', `<p>You can ask what data we hold about you, get a copy, correct or delete it, restrict or object to its use, or withdraw consent. Just write to us and we will reply within 30 days. Withdrawing consent does not affect what was done before.</p><p>You can complain to the Ukrainian Parliament Commissioner for Human Rights or, in the EU, to your national data protection authority.</p>`],
    ],
    ga: `<p>Only with your consent, we turn on <b>Google Analytics 4</b> (Google). It shows where visitors come from and how they use the site: page views, clicks, which sections you viewed and for how many seconds, the field where you left a form, device type and approximate location. The <code>_ga</code> and <code>_ga_…</code> cookies last up to 180 days. <a href="https://policies.google.com/technologies/partner-sites">How Google uses data</a>.</p>`,
    clarity: `<p>Only with your consent, we turn on <b>Microsoft Clarity</b>. It records how the page is used: clicks, scrolling, movements and heatmaps. Microsoft receives this data so we can improve the site and may use it for its own services, including Microsoft Advertising. Clarity cookies, including <code>_clck</code> and <code>_clsk</code>, last up to 1 year. <a href="https://privacy.microsoft.com/en-us/privacystatement">Microsoft Privacy Statement</a>.</p>`,
    choice: `<p>What you type into forms is never sent to these services. The site works the same if you decline, and you can change your choice at any time with the “Cookies” link at the bottom of the home page. Your answer is kept in the browser for 180 days and the source of your first visit for 90 days.</p>`,
    ads: `<p>Only with your separate consent, <b>Meta Pixel</b> works for Facebook and Instagram ads. It tells Meta that a page was viewed, a request was sent or Telegram was opened, but never sends numbers or texts. The <code>_fbp</code> and <code>_fbc</code> cookies last up to 90 days.</p>`,
  },
  ru: {
    title: 'Политика конфиденциальности',
    lead: 'Коротко: вы оставляете контакт, чтобы мы с вами связались. Мы не продаём ваши данные и удалим их по вашей просьбе.',
    updated: 'Обновлено 22 декабря 2026 года.',
    parts: [
      ['Кто отвечает за данные', `<p>Владелец данных: физическое лицо Родион Ковач, Одесса, Украина. Kovach Corporation это название его проекта. Связь: ${CONTACTS}.</p>`],
      ['Какие данные мы получаем', `<ul><li><b>Заявка:</b> телефон или Telegram, а также имя и описание задачи, если вы их укажете.</li><li><b>Отзыв:</b> компания, сфера, имя, должность, текст и контакт. Контакт не публикуем.</li><li><b>Вместе с формой:</b> адрес и язык страницы, сайт, с которого вы пришли, и рекламные метки из ссылки.</li><li><b>Автоматически:</b> IP-адрес, тип браузера и время запроса. Их видят хостинг сайта и наш сервер, который принимает формы и отдаёт странице курс валют и отзывы.</li></ul>`],
      ['Зачем', `<p>Чтобы ответить на вашу заявку, провести аудит или рассчитать цену, а отзыв показать на сайте после проверки. Основание: ваше согласие, которое вы даёте галочкой в форме, и ваш запрос на услугу. Технические данные нужны, чтобы сайт работал и был защищён.</p>`],
      ['Кто ещё видит данные', `<ul><li><b>Telegram:</b> туда приходят сообщения о заявках и отзывах.</li><li><b>Наш сервер автоматизации n8n:</b> принимает формы и хранит заявки и отзывы.</li><li><b>Netlify (США):</b> хостинг сайта.</li></ul><p>Эти сервисы могут обрабатывать данные за пределами Украины и ЕС.</p>`],
      ['Сколько храним', `<p>Заявки: до 12 месяцев после последнего контакта, если мы не начали работать вместе. Отзывы: пока они на сайте или пока вы не попросите их убрать.</p>`],
      ['Cookies и память браузера', `<p>Cookie <code>nf_lang</code> помнит выбранный язык 1 год. В памяти браузера хранится последний курс валют для калькулятора. Это нужно для работы сайта.</p>`],
      ['Ваши права', `<p>Вы можете узнать, какие ваши данные у нас есть, получить копию, исправить или удалить их, ограничить обработку, возразить против неё или отозвать согласие. Просто напишите нам, ответим в течение 30 дней. Отзыв согласия не влияет на то, что было сделано раньше.</p><p>Жалобу можно подать Уполномоченному Верховной Рады Украины по правам человека, а в ЕС в орган по защите данных вашей страны.</p>`],
    ],
    ga: `<p>Только с вашего согласия мы включаем <b>Google Analytics 4</b> (Google). Он показывает, откуда приходят посетители и как пользуются сайтом: просмотры, клики, какие разделы вы смотрели и сколько секунд, на каком поле оставили форму, тип устройства, примерное место. Cookies <code>_ga</code> и <code>_ga_…</code> действуют до 180 дней. <a href="https://policies.google.com/technologies/partner-sites">Как Google использует данные</a>.</p>`,
    clarity: `<p>Только с вашего согласия мы включаем <b>Microsoft Clarity</b>. Он записывает, как пользуются страницей: клики, прокрутку, движения, тепловые карты. Microsoft получает эти данные, чтобы мы улучшали сайт, и может использовать их для своих сервисов, в том числе Microsoft Advertising. Cookies Clarity, в том числе <code>_clck</code> и <code>_clsk</code>, действуют до 1 года. <a href="https://privacy.microsoft.com/en-us/privacystatement">Заявление Microsoft о конфиденциальности</a>.</p>`,
    choice: `<p>То, что вы пишете в формах, этим сервисам не передаётся. Отказ не влияет на работу сайта, а изменить выбор можно в любое время по ссылке «Cookies» внизу главной страницы. Ваш ответ хранится в браузере 180 дней, источник первого перехода 90 дней.</p>`,
    ads: `<p>Только с вашего отдельного согласия для рекламы в Facebook и Instagram работает <b>Meta Pixel</b>. Он сообщает Meta о просмотре страницы, факте заявки и нажатии на Telegram, но не передаёт номера и тексты. Cookies <code>_fbp</code> и <code>_fbc</code> действуют до 90 дней.</p>`,
  },
};

exports.policy = (lang, on) => {
  const { title, lead, updated, parts, ga, clarity, ads, choice } = P[lang];
  const services = (on.ga ? ga : '') + (on.clarity ? clarity : '') + (on.ads ? ads : '') + (on.ga || on.clarity || on.ads ? choice : '');
  const body = parts.map(([h, html], i) => `<h2>${h}</h2>\n${html}${i === 5 ? services : ''}`).join('\n');
  return { title, body: `<h1>${title}</h1>\n<p class="lead">${lead}</p>\n${body}\n<p>${updated}</p>` };
};
