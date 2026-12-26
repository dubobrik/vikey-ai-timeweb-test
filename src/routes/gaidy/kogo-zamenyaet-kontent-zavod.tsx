import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

// Текст: .business/marketing/seo/stati/kogo-zamenyaet-kontent-zavod/draft.md (26.12.2026, докрутка 26.12)
// Цену, внутренние имена скиллов и сервис оживления не называем
const PAGE_URL = "https://chelovek-neiroset.ru/gaidy/kogo-zamenyaet-kontent-zavod/";
const OG_IMAGE = "https://chelovek-neiroset.ru/vikey-og.jpg";
const H1 = "10 ролей, которые закрывает ИИ контент-завод: примеры для бьюти-сферы";
const PAGE_TITLE = "10 ролей контент-завода для бьюти | Vikey AI";
const PAGE_DESC =
  "Продвижение салона красоты через 10 ролей ИИ контент-завода: нейрофотосессия, монтаж рилс, ИИ-аватар, маникюр, брови, косметология. Матрица запуска и шаблон выбора";
const PUBLISHED = "2026-12-26";
const TG_DM = "https://t.me/Vikey_shel";

const faq: [string, string][] = [
  [
    "Обязательно ли подключать все 10 ролей сразу?",
    "Нет. Для частного мастера или небольшой студии достаточно начать с двух-трёх ролей, которые забирают больше всего часов между клиентами. Остальные добавляются по мере того, как появляется привычка принимать готовые материалы",
  ],
  [
    "Можно ли показывать работы «до/после», если картинки делает дизайнер?",
    "Нет. Реальные результаты процедур (маникюр, окрашивание, кожа после курса, брови) всегда снимают вживую на телефон. Дизайнер в системе помогает оформить эти фото: добавить подписи, собрать карусель, сделать обложку и единый стиль",
  ],
  [
    "Нужны ли отдельные подписки на каждую роль?",
    "Не на каждую. Часть ролей работает на одних и тех же языковых моделях (маркетолог, копирайтер, сценарист, аналитик), а отдельные сервисы обычно нужны для картинок, озвучки и видео. Точный набор зависит от того, какие форматы вы выбираете",
  ],
  [
    "Заменит ли контент-завод SMM-специалиста полностью?",
    "Нет. Он забирает рутину: сбор вариантов, черновики, нарезку, оформление и расписание. Понимание ваших клиенток, знание процедур и решение «что выпускаем, а что снимаем» всё равно остаются за вами",
  ],
  [
    "Как понять, что пора расширять список ролей?",
    "Когда первые две-три роли работают ровно хотя бы месяц и вы тратите на проверку меньше времени, чем раньше тратили на подготовку постов и роликов, можно добавлять следующую роль: например, подключить аналитика или воронку по кодовому слову",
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
    mainEntity: faq.map(([q, ans]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: ans } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: "https://chelovek-neiroset.ru/" },
      { "@type": "ListItem", position: 2, name: "Гайды", item: "https://chelovek-neiroset.ru/gaidy/" },
      { "@type": "ListItem", position: 3, name: "10 ролей контент-завода", item: PAGE_URL },
    ],
  },
];

export const Route = createFileRoute("/gaidy/kogo-zamenyaet-kontent-zavod")({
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
  component: GuideKontentZavodRoles,
});

const p = "mt-4 leading-relaxed text-muted-foreground";
const h2 = "mt-14 text-2xl font-bold sm:text-3xl";
const a = "font-semibold text-neon underline-offset-4 transition hover:underline";
const th = "border border-border bg-card px-2 py-2 text-left sm:px-3 font-semibold";
const td = "border border-border px-2 py-2 align-top sm:px-3 text-muted-foreground";

function Code({ children }: { children: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(children).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };
  return (
    <div className="relative mt-4">
      <button
        type="button"
        onClick={copy}
        className="absolute right-3 top-3 rounded-lg border border-border bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-neon/50"
      >
        {copied ? "Скопировано" : "Скопировать"}
      </button>
      <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-border bg-card p-4 pr-28 text-sm leading-relaxed">
        <code>{children}</code>
      </pre>
    </div>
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

function GuideKontentZavodRoles() {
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
          <a href="/" className="hover:text-foreground">Главная</a> / <a href="/gaidy/" className="hover:text-foreground">Гайды</a> / <span>10 ролей контент-завода</span>
        </nav>

        <article>
          <h1 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">{H1}</h1>
          <p className="mt-3 text-xs text-muted-foreground">Виктория Шелих · <time dateTime={PUBLISHED}>26 декабря 2026</time></p>

          <p id="otvet" className="mt-6 text-lg leading-relaxed">
            ИИ контент-завод закрывает повторяющиеся задачи контент-отдела из десяти ролей: маркетолог, копирайтер, дизайнер, сценарист, видеомонтажёр, продюсер цифрового героя, SEO-специалист, контент-менеджер, специалист по воронкам и аналитик. Задачи ему ставят обычными словами, без кода и сложных команд
          </p>
          <p className={p}>Начинать со всех десяти сразу не нужно. Выберите одну роль, на которую в салоне или частной практике сейчас уходит больше всего времени:</p>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-muted-foreground">
            <li>Клиентки постоянно спрашивают одно и то же в директе, но нет плана постов - начните с маркетолога и копирайтера</li>
            <li>Уже снимаете процесс работы, но устаёте резать и титровать - начните с видеомонтажёра</li>
            <li>Просмотры есть, а записи мало - подключите специалиста по воронкам</li>
          </ul>
          <p className={p}>Ниже разобрала все <a href="#roli" className={a}>10 ролей на примерах из бьюти-сферы</a>, показала, где обязательно нужен человек, и оставила <a href="#shablon" className={a}>готовый запрос</a>, чтобы выбрать первые три задачи для своего кабинета или салона</p>

          <h2 id="roli" className={h2}>Что можно отдать контент-заводу: 10 ролей на примерах бьюти</h2>
          <p className={p}>В таблице собрала реальные задачи для разных мастеров: от маникюра и бровей до косметологии и окрашивания волос. По тому же принципу роли работают и для одного частного мастера, и для студии на несколько кресел</p>
          <Table
            head={["Роль", "Пример задачи для системы", "Что получаете на выходе", "Ритм", "Что проверяет человек"]}
            rows={[
              ["1. Маркетолог", "Мастер маникюра: «Вот 20 вопросов от клиенток за месяц. Посмотри похожие каналы и собери темы на две недели»", "Контент-план, где каждая тема опирается на живой вопрос", "Раз в 2 недели", "Актуальны ли услуги и цены"],
              ["2. Копирайтер", "Косметолог: «Напиши пост, почему кожа шелушится после пилинга и что делать дома. Простым языком, без запугивания»", "Черновик в вашем стиле, плюс варианты для разных площадок", "2-4 раза в неделю", "Точность рекомендаций и тон"],
              ["3. Дизайнер", "Бровист: «Сделай карусель на 7 слайдов про уход после ламинирования и обложку в стиле нейрофотосессии»", "Картинки и нейрофотосессия в едином стиле студии", "1-3 раза в неделю", "Читаемость и детали на фото"],
              ["4. Сценарист", "Колорист: «Придумай сценку для ролика: клиентка показывает фото пепельного блонда из интернета и просит сделать так же за два часа»", "Сценарий с несколькими вариантами первых трёх секунд", "1-2 раза в неделю", "Похоже ли на ваших клиенток"],
              ["5. Видеомонтажёр", "Визажист: «Возьми запись разбора косметички на 20 минут, сделай монтаж рилс: нарежь 5 клипов с субтитрами и перебивками»", "Готовые вертикальные ролики для выкладки", "По мере съёмок", "Склейки и ошибки в титрах"],
              ["6. Продюсер героя и озвучки", "Мастер депиляции: «Собери ролик, где говорит наш ИИ-аватар с моей озвучкой, на тему первого визита без стеснения»", "Видео без необходимости каждый раз вставать перед камерой", "1-2 раза в неделю", "Лицо, руки, голос, мимика"],
              ["7. SEO-специалист", "Массажный салон: «Подбери запросы, по которым нас ищут в Яндексе, и напиши гайд про выбор курса массажа спины»", "Статья-ответ под поиск, которая приводит читателей месяцами", "2-4 раза в месяц", "Факты и противопоказания"],
              ["8. Контент-менеджер", "Лэшмейкер: «Убери технические метки и поставь готовые ролики и посты на вторник и четверг в 10 утра»", "Расписание и публикация там, где подключена соцсеть", "По расписанию", "Вход в аккаунты и финальное «да»"],
              ["9. Специалист по воронкам", "Студия ногтевого сервиса: «Настрой ответ по кодовому слову \"ДИЗАЙН\" под роликом: отправь подборку работ и предложи свободное окошко»", "Цепочка сообщений, которая ведёт зрителя в запись", "Постоянно", "Свободные окна и вежливость тона"],
              ["10. Аналитик", "Салон красоты: «Посмотри цифры за месяц: какие посты и ролики чаще сохраняли и после каких писали в директ?»", "Список рабочих тем и план, что повторить в следующем месяце", "Раз в месяц", "Выводы и загрузка мастеров"],
            ]}
          />
          <figure className="mt-8">
            <img src="/assets/digital-double.webp" alt="Пример цифрового двойника для регулярных роликов без съёмок" width={1280} height={720} loading="lazy" className="w-full rounded-2xl border border-border" />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">Роль «Продюсер героя и озвучки»: цифровой персонаж может регулярно снимать ролики без камеры</figcaption>
          </figure>
          <figure className="mt-8">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/assets/reklama-kosmetika-nanesenie.webp"
              className="mx-auto w-full max-w-sm rounded-2xl border border-border bg-card"
            >
              <source src="/assets/reklama-kosmetika-nanesenie.mp4" type="video/mp4" />
            </video>
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">Пример мини-видео для бьюти: ролик нанесения косметики без аренды студии</figcaption>
          </figure>
          <p className={p}>Получается небольшая редакция для продвижения салона красоты и частной практики, только без десяти отдельных зарплат и долгих планёрок. Как устроена работа такой системы целиком от идеи до публикации, я разобрала в гайде <a href="/gaidy/ii-kontent-zavod/" className={a}>что такое ИИ контент-завод</a></p>

          <h2 className={h2}>Где система ошибается и почему человек нужен всегда</h2>
          <p className={p}>На первом круге нейросеть часто пишет казённо: «Милые дамы! Рады пригласить вас на преображение». Её один раз поправляют (показывают три-пять своих обычных переписок с клиентками, список нелюбимых слов и частые вопросы), и правка становится правилом</p>
          <p className={p}>В бьюти-сфере есть ещё три вещи, которые нельзя отдавать системе без проверки глазами:</p>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-relaxed text-muted-foreground">
            <li><strong className="text-foreground">Смысл, цены и здоровье.</strong> Система не знает, какие акции вы закрыли вчера, какие составы у вас закончились и какие есть противопоказания к процедуре (особенно в косметологии, лазере и массаже)</li>
            <li><strong className="text-foreground">Руки, кожа и детали на фото.</strong> Нейросеть может нарисовать шесть пальцев на маникюре, переборщить с «пластиковой» кожей вместо живой или поменять оттенок окрашивания, который вы вообще не делаете. Поэтому картинки и клипы смотрят до конца глазами</li>
            <li><strong className="text-foreground">Финальное решение.</strong> Вы смотрите готовое и говорите «да» или «переделай». Повторяющиеся шаги между вашими правками система делает сама</li>
          </ul>
          <p className={p}>Когда в салоне нужна не постоянная сетка контента, а один-два ролика к 8 марта или запуску нового мастера, собирать ради них все десять ролей нет смысла. Проще сразу посмотреть, как работает <a href="/gaidy/vnedrenie-ii-v-biznes/" className={a}>внедрение ИИ в бизнес</a>, и закрыть одну конкретную задачу</p>

          <h2 className={h2}>С какой роли начать в бьюти, если запускаете впервые</h2>
          <p className={p}>Мастера и владелицы студий часто пытаются подключить сразу всё: и ролики, и статьи, и карусели, и ботов. В итоге через неделю не доходят руки ни до чего, потому что между записями и так плотный график</p>
          <p className={p}>Удобнее идти от узкого места, которое болит прямо сейчас:</p>
          <Table
            head={["Ваша ситуация", "Первые 2 роли", "Что отложить на потом"]}
            rows={[
              ["Совсем нет идей, о чём снимать, а фото работ «не заходят»", "Маркетолог + Сценарист", "Видеомонтаж, SEO"],
              ["Ведёте прямые эфиры, обучаете мастеров или снимаете длинные разборы", "Видеомонтажёр + Контент-менеджер", "Цифровой герой"],
              ["Стесняетесь камеры, работаете с деликатной темой (депиляция, подология)", "Продюсер героя + Сценарист", "Сложные воронки"],
              ["Клиенты ищут услугу рядом с домом в поиске, а салон живёт только на сарафане", "SEO-специалист + Специалист по воронкам", "Ежедневные карусели"],
              ["Под роликами много вопросов «сколько стоит», но отвечать некогда", "Специалист по воронкам (бот)", "Наращивание охватов"],
            ]}
          />
          <p className={p}>Если последний пункт про вас, сначала закройте приём сообщений: в этом помогает отдельный разбор про <a href="/telegram-boty-dlya-biznesa/" className={a}>чат-ботов для бизнеса</a>. Иначе новые ролики только добавят потерянных записей, пока вы держите в руках кисть или аппарат</p>
          <p className={p}>А если пока непонятно, на какой услуге делать упор и чем отстроиться от соседних студий, ролики не спасут: сначала стоит разобраться с основой через <a href="/upakovka-proekta/" className={a}>упаковку проекта</a></p>
          <figure className="mt-8">
            <img src="/assets/permanent-makeup-portfolio.webp" alt="Пример сайта студии перманентного макияжа из портфолио Vikey AI" width={1280} height={720} loading="lazy" className="w-full rounded-2xl border border-border" />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">Упаковка в бьюти-сфере на живом примере: <a href="/case-sayt-permanentnogo-makiyazha/" className={a}>кейс сайта студии перманентного макияжа</a></figcaption>
          </figure>

          <h2 id="shablon" className={h2}>Шаблон: какие 3 роли отдать первыми</h2>
          <p className={p}>Скопируйте этот запрос, подставьте свои данные и отправьте любой нейросети (или мне, если хотите разобрать вместе). Он работает отдельно от этой статьи, к нему удобно возвращаться раз в квартал</p>
          <Code>{`Я работаю в бьюти-сфере: [услуга и город, частный мастер или студия].
Мои основные клиентки: [кто они и с каким запросом приходят чаще всего].
Сейчас я веду соцсети так: [площадки и как часто выходят посты/ролики].
Больше всего времени у меня съедает: [назовите 2-3 действия].
У меня уже есть материалы: [переписки в директе / длинные видео / фото работ / ничего].

Вот 10 ролей контент-завода: маркетолог, копирайтер, дизайнер, сценарист,
видеомонтажёр, продюсер героя и озвучки, SEO-специалист, контент-менеджер,
специалист по воронкам, аналитик.

Выбери 3 роли, которые дадут мне самую заметную разгрузку в ближайший месяц.
Для каждой роли напиши:
1. Какую конкретную задачу она снимет с меня.
2. Что мне нужно будет подготовить на входе.
3. Что я должна проверять глазами, прежде чем выпускать готовое.
Остальные 7 ролей убери в список «пока не трогать».`}</Code>

          <h2 className={h2}>Что почитать рядом по шагам</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-muted-foreground">
            <li>Если хотите сначала сделать один ролик и проверить отклик - посмотрите гайд <a href="/gaidy/scenariy-dlya-multika/" className={a}>как написать сценарий для мультика</a></li>
            <li>Если хотите понять весь процесс сборки одного нейромультика - откройте разбор <a href="/gaidy/multik-s-pomoshchyu-neyroseti/" className={a}>как сделать мультик с помощью нейросети</a></li>
            <li>Если продаёте косметику или товары на маркетплейсах - посмотрите разбор <a href="/gaidy/kontent-zavod-dlya-marketpleysov/" className={a}>карточки для маркетплейсов через ИИ контент-завод</a></li>
            <li>Если нужен настроенный под ваш салон или практику конвейер - условия и примеры собраны на странице <a href="/kontent-zavod/" className={a}>контент-завод под ключ</a></li>
          </ul>

          <h2 className={h2}>Частые вопросы</h2>
          <div className="mt-5 space-y-6">
            {faq.map(([q, ans]) => (
              <section key={q}>
                <h3 className="text-lg font-semibold">{q}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{ans}</p>
              </section>
            ))}
          </div>

          <h2 className={h2}>Когда хотите подобрать роли под свой салон или практику</h2>
          <Cta href={TG_DM} label="Написать мне в Telegram">
            <p className="leading-relaxed">Напишите мне в Telegram пару строк: какой бьюти-услугой занимаетесь и на что сейчас уходит больше всего времени. Посмотрю на вашу задачу и подскажу, какие две-три роли имеет смысл отдать первыми, а что пока оставить как есть</p>
            <p className="mt-3 text-sm text-muted-foreground">Как я его настраиваю и что он делает: <a href="/kontent-zavod/" className={a}>страница контент-завода</a></p>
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
