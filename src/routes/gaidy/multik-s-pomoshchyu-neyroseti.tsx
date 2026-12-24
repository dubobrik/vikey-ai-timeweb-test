import { createFileRoute } from "@tanstack/react-router";

// Текст: .business/marketing/seo/stati/multik-s-pomoshchyu-neyroseti/draft.md
// Цену, сервис оживления и кодовые слова не называем (решения Виктории)
const PAGE_URL = "https://chelovek-neiroset.ru/gaidy/multik-s-pomoshchyu-neyroseti/";
const OG_IMAGE = "https://chelovek-neiroset.ru/vikey-og.jpg";
const H1 = "Как сделать мультик с помощью нейросети: 6 шагов от идеи до готового ролика";
const PAGE_TITLE = "Как сделать мультик с помощью нейросети: 6 шагов | Vikey AI";
const PAGE_DESC =
  "Как сделать мультик с помощью нейросети: готовый запрос для сценария, одно лицо героя во всех кадрах, какие сцены оживлять, что получится бесплатно и список проверки клипа";
const PUBLISHED = "2026-12-24";
const TG_DM = "https://t.me/Vikey_shel";

const faq: [string, string][] = [
  [
    "Можно ли сделать мультик из фото?",
    "Да. Попросите нейросеть нарисовать по фото лист героя в стиле 3D-мультфильма, а дальше идите по тем же шагам. Берите только свои фото или те, на которые вам дали разрешение",
  ],
  [
    "Можно ли сделать мультик с телефона?",
    "Сценарий, картинки и монтаж можно. Я работаю на компьютере: там удобнее прикладывать листы героев и скачивать клипы",
  ],
  [
    "Какой длины делать первый мультик?",
    "Около 40 секунд, это шесть сцен. Так вы пройдёте весь путь и поймёте, где застреваете, до того как возьмётесь за большую историю",
  ],
  [
    "Можно ли брать героев из известных мультфильмов?",
    "Для своих роликов придумывайте своих. Известные персонажи защищены авторским правом, и для рекламы это риск",
  ],
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: H1,
    description: PAGE_DESC,
    inLanguage: "ru",
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    mainEntityOfPage: PAGE_URL,
    image: OG_IMAGE,
    author: { "@type": "Person", name: "Виктория Шелих", url: "https://chelovek-neiroset.ru/" },
    publisher: { "@type": "Organization", name: "Студия Vikey AI", url: "https://chelovek-neiroset.ru/" },
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["#otvet"] },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: "https://chelovek-neiroset.ru/" },
      { "@type": "ListItem", position: 2, name: "Гайды", item: "https://chelovek-neiroset.ru/gaidy/" },
      { "@type": "ListItem", position: 3, name: "Мультик с помощью нейросети", item: PAGE_URL },
    ],
  },
];

export const Route = createFileRoute("/gaidy/multik-s-pomoshchyu-neyroseti")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESC },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: OG_IMAGE },
      { property: "article:published_time", content: PUBLISHED },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESC },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: GuideMultikSPomoshchyuNeyroseti,
});

const p = "mt-4 leading-relaxed text-muted-foreground";
const h2 = "mt-14 text-2xl font-bold sm:text-3xl";
const a = "font-semibold text-neon underline-offset-4 transition hover:underline";
const th = "border border-border bg-card px-2 py-2 text-left sm:px-3 font-semibold";
const td = "border border-border px-2 py-2 align-top sm:px-3 text-muted-foreground";

function Code({ children }: { children: string }) {
  return (
    <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-border bg-card p-4 text-sm leading-relaxed">
      <code>{children}</code>
    </pre>
  );
}

function Table({ head, rows }: { head: string[]; rows: (string | React.ReactNode)[][] }) {
  return (
    <div className="mt-5 overflow-x-auto">
      <table className="w-full border-collapse text-[13px] sm:text-sm">
        <thead>
          <tr>{head.map((h) => <th key={h} className={th}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j} className={td}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Cta({ children, label, href }: { children: React.ReactNode; label: string; href: string }) {
  return (
    <aside className="mt-8 rounded-2xl border border-neon/30 bg-card p-6 sm:p-8">
      {children}
      <a href={href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded-lg bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow">
        {label}
      </a>
    </aside>
  );
}

function GuideMultikSPomoshchyuNeyroseti() {
  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="/" className="flex min-w-0 items-center gap-2" aria-label="На главную Vikey AI">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-primary text-sm font-bold text-primary-foreground">V</span>
            <span className="truncate font-display text-base font-semibold sm:text-lg">Студия Vikey AI</span>
          </a>
          <a href={TG_DM} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-lg bg-gradient-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-glow sm:px-4 sm:text-sm">
            Написать в Telegram
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-16">
        <nav aria-label="Хлебные крошки" className="text-xs text-muted-foreground">
          <a href="/" className="hover:text-foreground">Главная</a> / <a href="/gaidy/" className="hover:text-foreground">Гайды</a> / <span>Мультик с помощью нейросети</span>
        </nav>

        <article>
          <h1 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">{H1}</h1>
          <p className="mt-3 text-xs text-muted-foreground">Виктория Шелих · <time dateTime={PUBLISHED}>24 декабря 2026</time></p>

          <p id="otvet" className="mt-6 text-lg leading-relaxed">Чтобы сделать мультик с помощью нейросети, нужны шесть шагов: сценарий, лист героя, кадры, оживление, проверка и монтаж. Начинают со сценария, его можно получить прямо сейчас</p>
          <p className={p}>Откройте ChatGPT или любую нейросеть, с которой вы переписываетесь, вставьте текст и замените слова в скобках:</p>
          <Code>{`Ты сценарист коротких вертикальных мультиков. Придумай историю на 40 секунд про [кто герой и что у него случилось]. Начни сразу с конфликта, без приветствия. В середине поворот, в конце у героя получается. Разбей на 6 сцен. Для каждой напиши: место, кто в кадре, что делает, одна короткая реплика.`}</Code>
          <p className={p}>Придёт таблица или список из шести сцен. Прочитайте реплики вслух: там, где спотыкаетесь, попросите сказать проще. Это и есть план вашего мультика, дальше каждая сцена станет картинкой, а картинка - клипом</p>

          <h2 className={h2}>Шаг 1. Проверьте историю, пока ничего не нарисовано</h2>
          <p className={p}>Переписать сцену стоит минуту, а перерисовать готовый клип - вечер. Поэтому сначала проверяют сюжет</p>
          <p className={p}>Мой мультик «Торты» посмотрели 46,8 тысячи раз, и начинается он с реплики мужа: «С кем разговариваешь? Покажи». Никакого вступления. Зритель ещё не знает героиню, но уже за неё переживает</p>
          <p className={p}>Задайте своему сценарию три вопроса:</p>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-relaxed text-muted-foreground">
            <li>За кого я переживаю в первые три секунды?</li>
            <li>Есть ли фраза, которую захочется пересказать? В «Тортах» её говорит дочка: «Мам, ты обещала сказку»</li>
            <li>Что изменилось у героя к концу?</li>
          </ol>
          <p className={p}>Нет ответа на первый вопрос - попросите нейросеть: «Перепиши первую сцену, начни с ссоры, потери или неожиданного вопроса»</p>

          <h2 className={h2}>Шаг 2. Нарисуйте лист героя, чтобы лицо не менялось</h2>
          <p className={p}>Нейросеть рисует каждую картинку заново. Напишете «девушка с каштановыми волосами» шесть раз - получите шесть разных девушек. Это самая частая беда нейромультиков</p>
          <p className={p}>Выход - лист героя: одна картинка, где персонаж стоит с трёх сторон. Её рисуют первой. Это можно сделать в том же ChatGPT, он умеет и картинки:</p>
          <Code>{`Нарисуй лист персонажа для 3D-мультфильма: один и тот же герой в полный рост, спереди, вполоборота и сбоку. Фон светло-серый, без текста. Герой: [возраст, волосы, лицо, одежда, обувь].`}</Code>
          <figure className="mt-6">
            <img src="/assets/zavod-list-geroya.webp" alt="Лист героини Марины для мультика «Торты»: один персонаж с трёх сторон в двух образах" width={1024} height={1280} loading="lazy" className="w-full rounded-2xl border border-border" />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">Лист Марины: сверху она в начале истории, снизу через год</figcaption>
          </figure>
          <p className={p}>Сохраните картинку на компьютер. Когда просите нарисовать сцену, нажмите плюс или скрепку рядом с полем сообщения, выберите этот файл и напишите: «Герой точно как на картинке». Так нужно делать для каждого кадра. Второго героя рисуйте, приложив лист первого, и добавьте «в точно таком же стиле»</p>
          <p className={p}>Одежду выбирайте сразу под место действия. У меня героиня пришла в гости в домашних тапках, потому что на листе она была в домашнем&nbsp;)</p>

          <h2 className={h2}>Шаг 3. Сделайте по одной картинке на сцену</h2>
          <p className={p}>Одна картинка - начало одного клипа. На минуту-полторы мультика уходит 9-12 клипов, в «Тортах» 12 кадров на 1 минуту 33 секунды. Для первого раза хватит шести</p>
          <p className={p}>В запросе на кадр напишите четыре вещи: место и время суток, кто где стоит, что делает и куда смотрит. И приложите листы всех героев, которые есть в сцене. Картинка нужна вертикальная</p>
          <figure className="mt-6">
            <img src="/assets/zavod-torty-vecher.webp" alt="Кадр мультика «Торты»: дочка с книжкой ждёт, пока мама украшает торт" width={800} height={1200} loading="lazy" className="mx-auto w-full max-w-sm rounded-2xl border border-border" />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">Сцена на одну картинку: кто где стоит, что делает и куда смотрит</figcaption>
          </figure>
          <p className={p}>Две вещи нейросеть рисует плохо, и их проще обойти, чем исправлять:</p>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-relaxed text-muted-foreground">
            <li><strong className="text-foreground">Экран телефона.</strong> Напишите «зритель видит только заднюю сторону телефона», иначе вместо букв будут каракули</li>
            <li><strong className="text-foreground">Сложные руки.</strong> Спрячьте кисть за чашку, сумку или спину другого героя</li>
          </ul>

          <h2 className={h2}>Шаг 4. Оживите только те сцены, где говорят</h2>
          <p className={p}>Оживление - самая дорогая часть: платные сервисы берут деньги за каждую попытку, а бесплатные дают несколько клипов в день. Поэтому не оживляйте всё подряд</p>
          <p className={p}>В «Тортах» оживляли 9 кадров из 12. Остальные три - картинки, к которым на монтаже медленно приближается камера</p>
          <Table
            head={["Что в сцене", "Что делать"]}
            rows={[
              ["Герой говорит", "Оживлять"],
              ["Герой делает что-то важное: уходит, роняет, обнимает", "Оживлять"],
              ["Пустая комната, предмет, пауза", "Оставить картинкой, движение добавить на монтаже"],
            ]}
          />
          <p className={p}>Для первого раза возьмите сцену без слов и попробуйте Kling: загружаете картинку, пишете, что происходит, и получаете клип на несколько секунд. С русской речью он у меня путал слова, поэтому в первом мультике голос можно записать на телефон и положить на монтаже поверх картинки. Мультик с рассказчиком за кадром собрать проще всего</p>
          <p className={p}>Когда захочется, чтобы герои говорили сами, выбирайте сервис по одной пробе. Возьмите кадр, где герой говорит, и дайте ему фразу из своего сценария. Потом проверьте три вещи: все ли слова сказаны правильно, попадают ли губы в речь, остался ли герой собой.</p>
          <p className={p}>Запрос для клипа пишите коротко: кто говорит, какую фразу, с каким настроением, и добавьте «камера почти неподвижна, лица и одежда без изменений»</p>

          <h2 className={h2}>Шаг 5. Проверьте каждый клип по списку</h2>
          <p className={p}>Ошибка часто прячется в середине. В одном клипе «Тортов» первый кадр был отличный, а потом телефон исчез со стола и на руке оказалось шесть пальцев</p>
          <figure className="mt-6">
            <img src="/assets/zavod-torty-telefon.webp" alt="Исправленный кадр мультика «Торты»: Катя показывает пальцем на телефон" width={800} height={1200} loading="lazy" className="mx-auto w-full max-w-sm rounded-2xl border border-border" />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">Тот же момент после переделки: телефон лежит на месте</figcaption>
          </figure>
          <p className={p}>Сохраните список и смотрите по нему каждый клип до конца:</p>
          <Table
            head={["Проверяю", "Что бывает не так", "Что делать"]}
            rows={[
              ["Руки", "Лишний палец, вывернутая кисть", "Перерисовать кадр, спрятать руку"],
              ["Предметы", "Чашка или телефон исчезли", "Дописать в запрос «телефон всё время лежит на столе»"],
              ["Лицо", "К концу клипа другой человек", "Приложить лист героя к кадру, оживить заново"],
              ["Слова", "Говорит не тот или не тому", "Указать в запросе, кто говорит и на кого смотрит"],
              ["Соседние клипы", "Сменилась одежда или комната", "Сверить оба кадра с листом героя"],
            ]}
          />
          <p className={p}>Сначала исправляйте картинку и только потом оживляйте её ещё раз</p>

          <h2 className={h2}>Шаг 6. Соберите ролик</h2>
          <p className={p}>Подойдёт CapCut или другой привычный редактор. Порядок такой:</p>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-relaxed text-muted-foreground">
            <li>Поставьте клипы по сценарию и обрежьте у каждого тишину в начале и в конце</li>
            <li>К сценам-картинкам добавьте медленное приближение</li>
            <li>Если голос записан отдельно, положите его на дорожку под картинкой. Выровняйте громкость и только после этого тихо подложите музыку</li>
            <li>Добавьте субтитры: многие смотрят без звука</li>
          </ol>
          <p className={p}>Посмотрите готовое с телефона. Мелкий текст и тихие слова лучше всего заметны там</p>

          <h2 className={h2}>Что получится бесплатно, а за что придётся платить</h2>
          <Table
            head={["Этап", "Бесплатно", "Когда платить"]}
            rows={[
              ["Сценарий", "Да, хватает обычного чата с нейросетью", "Не нужно"],
              ["Герои и кадры", "Да, но есть дневной лимит", "Когда нужно много кадров за один вечер"],
              ["Оживление", "Есть сервисы с несколькими клипами в день", "Когда важен срок"],
              ["Монтаж", "Да, в бесплатной версии редактора", "По желанию"],
            ]}
          />
          <p className={p}>Без оплаты вы платите временем. При двух клипах в день девять говорящих сцен займут около пяти дней. На сюжет, героев и кадры у меня уходит один-два вечера</p>

          <h2 className={h2}>Частые вопросы</h2>
          <div className="mt-5 space-y-6">
            {faq.map(([q, ans]) => (
              <section key={q}>
                <h3 className="text-lg font-semibold">{q}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{ans}</p>
              </section>
            ))}
          </div>

          <h2 className={h2}>Когда хочется быстрее</h2>
          <Cta href="https://t.me/Vikey_shel" label="Написать мне в Telegram">
            <p className="leading-relaxed">Всё, на чём я сама спотыкалась, собрано в пошаговом гайде за 500 ₽: где я оживляю мультики с русской речью, мои запросы и разбор ошибок. А когда мультики нужны постоянно, посмотрите <a href="/kontent-zavod/" className={a}>контент-завод</a>: там эти шаги делает система. Сомневаетесь, что подойдёт, напишите мне пару строк о своей идее</p>
          </Cta>
        </article>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>© {new Date().getFullYear()} Vikey AI. Все права защищены.</span>
          <span className="flex gap-4">
            <a href="/gaidy/" className="transition hover:text-foreground">Все гайды</a>
            <a href="/" className="transition hover:text-foreground">Вернуться на главную</a>
          </span>
        </div>
      </footer>
    </div>
  );
}
