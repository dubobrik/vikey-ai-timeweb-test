import { createFileRoute } from "@tanstack/react-router";

// Текст: .business/marketing/seo/stati/ii-kontent-zavod/draft.md (24.12.2026)
// Цену, сервис оживления и кодовые слова не называем (решения Виктории)
const PAGE_URL = "https://chelovek-neiroset.ru/gaidy/ii-kontent-zavod/";
const OG_IMAGE = "https://chelovek-neiroset.ru/vikey-og.jpg";
const H1 = "ИИ контент-завод: что это такое и как он делает мультик от идеи до публикации";
const PAGE_TITLE = "ИИ контент-завод: что это и как работает | Vikey AI";
const PAGE_DESC =
  "Что такое ИИ контент-завод простыми словами: путь одного мультика от идеи до публикации, что делает система, а что остаётся вам, кому он не нужен и 8 вопросов продавцу до оплаты";
const PUBLISHED = "2026-12-24";
const TG_DM = "https://t.me/Vikey_shel";

const faq: [string, string][] = [
  [
    "Чем контент-завод отличается от курса?",
    "На курсе вас учат делать ролики, и дальше вы делаете их сами. Завод - это уже настроенная система: шаги выполняет она, а вы выбираете и проверяете",
  ],
  [
    "Справлюсь ли я без технических знаний?",
    "Для работы с готовой системой программировать не нужно, если её настроили и показали вам каждый шаг. Настройка сложнее, её лучше отдать тому, кто это уже делал",
  ],
  [
    "Нужен ли компьютер?",
    "Моей системе нужен: она устанавливается на компьютер",
  ],
  [
    "Он делает только мультики?",
    "Нет. Можно настроить его на посты, карусели, рекламу и ролики с ведущим, меняются сами шаги. Я показываю мультики, потому что делаю их чаще всего",
  ],
  [
    "Гарантирует ли контент-завод просмотры?",
    "Многое зависит от ваших усилий: как часто вы ставите системе задачи и меняете ли темы по цифрам. На моём аккаунте самый популярный ролик посмотрели больше чем в 1 000 раз чаще, чем самый незаметный. Поэтому не судите по первому ролику: выпустите несколько на разные темы, посмотрите, какая сработала, и попросите систему продолжить её. Я поставила такую систему знакомым и сама на ней работаю. У вас цифра будет своя",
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
      { "@type": "ListItem", position: 3, name: "ИИ контент-завод", item: PAGE_URL },
    ],
  },
];

export const Route = createFileRoute("/gaidy/ii-kontent-zavod")({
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
  component: GuideKontentZavod,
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

function GuideKontentZavod() {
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
          <a href="/" className="hover:text-foreground">Главная</a> / <a href="/gaidy/" className="hover:text-foreground">Гайды</a> / <span>ИИ контент-завод</span>
        </nav>

        <article>
          <h1 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">{H1}</h1>
          <p className="mt-3 text-xs text-muted-foreground">Виктория Шелих · <time dateTime={PUBLISHED}>24 декабря 2026</time></p>

          <p id="otvet" className="mt-6 text-lg leading-relaxed">
            ИИ контент-завод - это настроенная цепочка нейросетей и программ, которая ведёт ролик от идеи до публикации: сценарий, картинки, клипы, монтаж, подпись, выкладка. Вы даёте идею и принимаете работу, повторяющиеся шаги делает система
          </p>
          <p className={p}>Нужен ли он вам, видно по одной цифре. Посчитайте, сколько роликов в месяц вы готовы выпускать хотя бы три месяца подряд, и найдите свою строку:</p>
          <Table
            head={["Ваша ситуация", "Что взять"]}
            rows={[
              ["Нужен один ролик: поздравление, реклама к празднику", "Закажите ролик, завод не нужен"],
              ["Пока присматриваетесь, нужны ли вам ролики", "Начните с одного готового ролика, завод покупать рано"],
              ["Ролики нужны каждую неделю, а время уходит на монтаж и выкладку", "Завод имеет смысл"],
            ]}
          />
          <p className={p}>Попали в третью строку - скопируйте <a href="#voprosy" className={a}>вопросы продавцу</a> и отправьте их до оплаты. Дальше покажу на своём мультике, где система справляется, а где без человека никак</p>

          <h2 className={h2}>Что можно поручить контент-заводу</h2>
          <p className={p}>Представьте, что у вашей студии есть своя команда: маркетолог, копирайтер, дизайнер, сценарист и контент-менеджер. Работает она почти круглосуточно, и всё это одна система на базе ИИ. Задачи ей ставят обычными словами. Вот как это выглядит на примере студии маникюра:</p>
          <Table
            head={["Кого заменяет", "Что вы пишете системе", "Что получаете"]}
            rows={[
              ["Маркетолог", "«Вот 20 вопросов от клиенток за месяц. Собери из них темы на две недели»", "План, где каждая тема отвечает на живой вопрос"],
              ["Копирайтер", "«Напиши пост, почему покрытие отходит на третий день. Без запугивания»", "Черновик в вашем стиле, факты проверяет мастер"],
              ["Дизайнер", "«Сделай из этого поста карусель на 7 слайдов»", "Картинки с текстом, которые можно листать"],
              ["Сценарист", "«Придумай сценку: клиентка в пятый раз переносит запись»", "Сценарий для ваших героев"],
              ["Контент-менеджер", "«Поставь это на вторник и четверг, в 10 утра»", "Публикации по расписанию там, где подключена соцсеть"],
            ]}
          />
          <p className={p}>Больше всего я люблю строку про сценариста. Героем может быть реалистичный цифровой персонаж или мультяшный: он рассказывает об услугах, даёт советы, шутит. Если герои переходят из ролика в ролик, получается мини-сериал, и вас начинают узнавать по ним</p>
          <p className={p}>Раз в месяц покажите системе цифры по роликам и постам и спросите, какие темы смотрят чаще. По ответу меняется план на следующий месяц</p>
          <p className={p}>Первое время с ней придётся посидеть. Она как ребёнок, который очень быстро учится: написала слишком официально - покажите три своих сообщения клиентам и скажите «пиши так». Правку она запоминает как правило, и в следующий раз поправлять приходится меньше. Потом вы в основном поглядываете на экран и принимаете готовое</p>
          <p className={p}>Так можно сократить расходы на контент: вам не нужен отдельный человек на каждую из пяти задач. Но один человек, который смотрит готовое, нужен всегда, и ниже видно почему</p>

          <h2 className={h2}>Как мультик проходит путь от идеи до публикации</h2>
          <p className={p}>Покажу на «Тортах», это серия моего мультсериала. Марина печёт торты на заказ, дочка ждёт сказку, а мама весь вечер отвечает клиентам. Мультик идёт 1 минуту 33 секунды и набрал 46,8 тысячи просмотров (до него мои ролики обычно набирали не больше 200)</p>
          <figure className="mt-6">
            <img src="/assets/zavod-torty-vecher.webp" alt="Кадр мультика «Торты»: дочка с книжкой ждёт, пока мама украшает торт" width={800} height={1200} loading="lazy" className="mx-auto w-full max-w-sm rounded-2xl border border-border" />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">Дочка ждёт сказку, а на столе светится телефон с заказами</figcaption>
          </figure>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-relaxed text-muted-foreground">
            <li><strong className="text-foreground">Идея.</strong> Я взяла ход истории у ролика, который уже залетел: где конфликт, где поворот, чем кончается. Героев, место и слова придумали новые</li>
            <li><strong className="text-foreground">Сценарий.</strong> Нейросеть написала реплики и разбила историю на 12 кадров. Я прочитала и утвердила</li>
            <li><strong className="text-foreground">Герои и кадры.</strong> Сначала рисуется лист героя (один человек с трёх сторон), потом сцены с ним. Без листа у Марины в каждом кадре было бы новое лицо</li>
            <li><strong className="text-foreground">Клипы.</strong> Оживляли 9 кадров, где герои говорят. Ещё 3 сделали движением камеры на монтаже, так дешевле и быстрее</li>
            <li><strong className="text-foreground">Монтаж.</strong> Программа склеила клипы, поставила субтитры и подравняла звук</li>
            <li><strong className="text-foreground">Подпись и публикация.</strong> Нейросеть подготовила текст к ролику, а выложила я его уже после проверки</li>
          </ol>
          <figure className="mt-6">
            <img src="/assets/zavod-list-geroya.webp" alt="Лист героини Марины для мультика «Торты»: один персонаж с разных сторон" width={1024} height={1280} loading="lazy" className="w-full rounded-2xl border border-border" />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">Лист героини: по нему рисуются сцены с Мариной</figcaption>
          </figure>
          <p className={p}>Готовый мультик можно посмотреть <a href="https://vk.ru/clip867298362_456239072" target="_blank" rel="noopener noreferrer" className={a}>в ВК</a></p>

          <h2 className={h2}>Что делает система, а что остаётся вам</h2>
          <Table
            head={["Этап", "Система", "Вы"]}
            rows={[
              ["Идея", "Находит залетевшие ролики в вашей нише", "Выбираете, какой вам близок"],
              ["Сценарий", "Пишет историю и реплики", "Проверяете, похоже ли это на вас и ваших клиентов"],
              ["Кадры", "Рисует героев и сцены", "Смотрите на лица, руки, предметы"],
              ["Клипы", "Делает варианты", "Выбираете лучший или просите переделать"],
              ["Монтаж", "Склеивает, ставит субтитры, сводит звук", "Смотрите ролик целиком"],
              ["Выкладка", "Публикует туда, что подключено", "Сами входите в свои аккаунты и даёте «да»"],
            ]}
          />
          <p className={p}>Самое ценное в правой колонке - вкус и знание своих клиентов. Система не знает, что ваши покупатели обижаются на шутки про вес или что торт на фото вы уже полгода не печёте</p>
          <p className={p}>Соцсети подключаются по одной, и у каждой свои правила. Поэтому «выкладываем сразу везде» всегда уточняйте: куда именно и кто это настраивает</p>

          <h2 className={h2}>Где система ошибается</h2>
          <p className={p}>В «Тортах» был клип, где Катя показывает на телефон. Нейросеть сделала его красиво, только телефон посреди сцены исчез, а на руке у Кати оказалось шесть пальцев. Пришлось перерисовать кадр и сделать клип заново</p>
          <figure className="mt-6">
            <img src="/assets/zavod-torty-telefon.webp" alt="Исправленный кадр мультика «Торты»: Катя показывает пальцем на телефон" width={800} height={1200} loading="lazy" className="mx-auto w-full max-w-sm rounded-2xl border border-border" />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">Кадр после переделки: телефон лежит на месте</figcaption>
          </figure>
          <p className={p}>В другом клипе девочка тянет баночку маме, а говорит «Пап, смотри!». Картинка хорошая, голос хороший, и всё равно в переделку. Такую ошибку программа не замечает, её видит человек, который знает историю</p>
          <Table
            head={["Что ломается", "Что с этим делать"]}
            rows={[
              ["У героя меняется лицо", "Рисовать все кадры по одному листу героя"],
              ["Пропадают предметы, лишние пальцы", "Смотреть клип целиком, а не первый кадр. Кадр исправить и сделать клип заново"],
              ["Реплику говорит не тот или не тому", "Сверять каждый клип со сценарием"],
              ["Попытки уходят в брак", "Заранее закладывать переделки в расходы"],
            ]}
          />
          <p className={p}>Моя первая серия прошла три круга правок. Заложите столько же на свой первый ролик и спросите продавца, входят ли правки в цену</p>

          <h2 className={h2}>Из чего складывается цена контент-завода</h2>
          <p className={p}>Обычно люди видят одну сумму, а платить приходится за три вещи:</p>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-relaxed text-muted-foreground">
            <li><strong className="text-foreground">Настройка.</strong> Один раз: поставить систему, подготовить героев и стиль, подключить соцсети</li>
            <li><strong className="text-foreground">Нейросети.</strong> Регулярно: платные сервисы берут деньги за каждую попытку, и неудачную тоже</li>
            <li><strong className="text-foreground">Ваше время.</strong> Выбрать идею, посмотреть клипы, утвердить ролик</li>
          </ul>
          <p className={p}>Сравнивайте предложения по цене одного готового ролика. Сложите расходы на нейросети за месяц и разделите на число роликов, которые вы приняли (брак не считаем). Стоимость настройки разделите на все ролики, которые планируете выпустить</p>
          <p className={p}>Как прикинуть пользу от автоматизации в часах, я показала в гайде <a href="/gaidy/vnedrenie-ii-v-biznes/" className={a}>про внедрение ИИ в бизнес</a></p>

          <h2 className={h2}>Когда контент-завод не нужен</h2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-relaxed text-muted-foreground">
            <li><strong className="text-foreground">Нужен один ролик.</strong> Проще заказать: вот как я делаю <a href="/reklamnye-roliki/" className={a}>рекламные ролики</a> и <a href="/ai-video-dlya-biznesa/" className={a}>ИИ-видео для бизнеса</a></li>
            <li><strong className="text-foreground">Непонятно, о чём говорить.</strong> Завод ускорит выпуск, но не решит за вас, кому и что вы продаёте. Начните с <a href="/upakovka-proekta/" className={a}>упаковки проекта</a></li>
            <li><strong className="text-foreground">Заявки уже есть, а отвечать некому.</strong> Новые ролики добавят сообщений, на которые никто не ответит. Сначала поставьте <a href="/telegram-boty-dlya-biznesa/" className={a}>бота, который отвечает клиентам</a></li>
            <li><strong className="text-foreground">Некому смотреть готовое.</strong> Без человека на приёмке в ленту уйдут те самые шесть пальцев</li>
          </ul>

          <h2 id="voprosy" className={h2}>Вопросы продавцу до оплаты</h2>
          <p className={p}>Скопируйте и отправьте тому, кто предлагает вам завод. Подойдёт и для меня&nbsp;)</p>
          <Code>{`Здравствуйте! Прежде чем решить, хочу уточнить:
1. Покажите ролик, который система сделала. Что в нём человек делал руками?
2. Какие шаги после настройки остаются мне?
3. В какие соцсети она выкладывает уже сейчас, а какие только в планах?
4. Сколько в месяц уходит на нейросети и кто за них платит?
5. Сколько попыток обычно уходит на один готовый клип?
6. На чьём компьютере и в чьих аккаунтах всё работает?
7. Что останется у меня, если мы перестанем работать вместе?
8. Кто чинит, когда нейросеть или соцсеть что-то поменяет?`}</Code>
          <p className={p}>Хороший признак - вам отвечают примерами и цифрами. Если вместо ответа обещают просмотры или доход, не торопитесь платить: просмотры зависят от темы, ролика и самой площадки, и заранее их никто не знает</p>

          <h2 className={h2}>Частые вопросы</h2>
          <div className="mt-5 space-y-6">
            {faq.map(([q, ans]) => (
              <section key={q}>
                <h3 className="text-lg font-semibold">{q}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{ans}</p>
              </section>
            ))}
          </div>

          <h2 className={h2}>Когда идей много, а до роликов не доходят руки</h2>
          <Cta href={TG_DM} label="Написать мне в Telegram">
            <p className="leading-relaxed">Напишите мне в Telegram пару строк: чем занимаетесь и какие ролики хотите. Я посмотрю и скажу, нужен ли вам контент-завод или пока хватит одного ролика (бывает и так)</p>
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
