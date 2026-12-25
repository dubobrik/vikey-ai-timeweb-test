import { createFileRoute } from "@tanstack/react-router";

// Текст: .business/marketing/seo/stati/scenariy-dlya-multika/draft.md
// Цену, сервис оживления и кодовые слова не называем (решения Виктории)
const PAGE_URL = "https://chelovek-neiroset.ru/gaidy/scenariy-dlya-multika/";
const OG_IMAGE = "https://chelovek-neiroset.ru/vikey-og.jpg";
const H1 = "Сценарий для мультика: как написать самому или с нейросетью, шаблон и пример";
const PAGE_TITLE = "Сценарий для мультика: шаблон, пример и запрос нейросети | Vikey AI";
const PAGE_DESC =
  "Как написать сценарий для мультика: шаблон сцены, готовый пример на шесть сцен, запрос для нейросети и проверка, которая ловит ошибки до рисования";
const PUBLISHED = "2026-12-25";
const TG_DM = "https://t.me/Vikey_shel";

const faq: [string, string][] = [
  [
    "Где взять готовый сценарий мультика для детей?",
    "Возьмите таблицу с ёжиком Прошей из этой статьи. Поменяйте героя, его страх и предмет, который его напугал, а порядок сцен оставьте. Получится уже ваша история",
  ],
  [
    "Что делать, если в сценарии мультика с ребёнком слишком много идей?",
    "Выберите одну беду, с которой герой справится за шесть сцен. Остальные идеи запишите отдельным списком, из них получатся следующие серии",
  ],
  [
    "Какой ИИ подойдёт для сценария мультика?",
    "Любой, который отвечает текстом. Сервис для видео на этом этапе не нужен: сценарий - это только слова, а картинки и клипы делают потом",
  ],
  [
    "Чем сценарий отличается от раскадровки?",
    "Сценарий рассказывает словами, что происходит в каждой сцене. Раскадровка показывает те же сцены рисунками: где стоит герой и что попало в кадр. Сначала пишут сценарий, потом по нему рисуют раскадровку",
  ],
  [
    "Сколько слов нужно на одну сцену?",
    "Я держусь правила: не больше 20 слов на 10 секунд, считая реплики всех героев. В моём мультике «Торты» около 130 слов на весь сценарий, а в трёх сценах герои молчат. Чтобы проверить себя, включите секундомер и прочитайте реплики вслух, с паузами",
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
      { "@type": "ListItem", position: 3, name: "Сценарий для мультика", item: PAGE_URL },
    ],
  },
];

export const Route = createFileRoute("/gaidy/scenariy-dlya-multika")({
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
  component: GuideScenariyDlyaMultika,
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

function GuideScenariyDlyaMultika() {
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
          <a href="/" className="hover:text-foreground">Главная</a> / <a href="/gaidy/" className="hover:text-foreground">Гайды</a> / <span>Сценарий для мультика</span>
        </nav>

        <article>
          <h1 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">{H1}</h1>
          <p className="mt-3 text-xs text-muted-foreground">Виктория Шелих · <time dateTime={PUBLISHED}>25 декабря 2026</time></p>

          <p id="otvet" className="mt-6 text-lg leading-relaxed">Сценарий для мультика - это таблица сцен (сцена - один кусочек истории). В каждой строке записано, где всё происходит, кто в кадре, что он делает, как меняется лицо, что говорит и что слышно</p>
          <p className={p}>Откройте <a href="https://alice.yandex.ru/" target="_blank" rel="noopener noreferrer" className={a}>Алису</a>, <a href="https://giga.chat/" target="_blank" rel="noopener noreferrer" className={a}>GigaChat</a> или другую нейросеть, вставьте запрос и впишите вместо скобок своего героя и его беду. В ответ придёт таблица из шести сцен:</p>
          <Code>{`Ты сценарист коротких мультиков. Напиши сценарий на 6 сцен.
Герой: [кто он и где живёт].
Беда: [что случилось].
Начни сразу с беды, без приветствия. В конце герой справляется сам.
Ответь таблицей с шестью столбцами: номер сцены и место, кто в кадре, что делает, лицо сначала и потом, реплика, звук.
В каждой сцене не больше двух действий и не больше 20 слов реплик на всех героев. Рядом с репликой укажи, кто и кому говорит. Важное для сюжета покажи действием, а не рассказом.`}</Code>
          <p className={p}>Когда нейросеть просит войти, зарегистрируйтесь и повторите запрос. Готовую таблицу перенесите в любой документ и поправьте под себя. Пишете без нейросети - заполните те же столбцы сами, пустой шаблон лежит ниже</p>

          <h2 className={h2}>Сценарий мультика: пример на шесть сцен</h2>
          <p className={p}>Запрос проверили на придуманном герое. В скобки вписали: «ёжик Проша, живёт один в маленьком домике под дубом» и «вечером в доме погас свет, а Проша боится темноты». Вот что получилось после небольшой правки (на телефоне листайте таблицу вбок, справа реплики и звук):</p>
          <Table
            head={["Номер и место", "Кто в кадре", "Что делает", "Лицо сначала и потом", "Реплика", "Звук"]}
            rows={[
              ["1. Кухня в домике, вечер", "Проша, у двери вешалка с пальто и шапкой", "Читает за столом. Лампа гаснет, книга падает из лапок", "Улыбается, потом глаза круглые, как пуговицы", "Проша лампе: «Ой! Лампа, ты чего?»", "Щелчок, тишина, за окном ухает сова"],
              ["2. Кухня, темно", "Проша, в углу рогатая тень", "Ныряет под стол и сворачивается в клубок", "Испуган, потом дрожит, иголки дыбом", "Проша себе: «Там... чудище с рогами!»", "Скрип половиц, стук сердца"],
              ["3. Угол у двери", "Проша и та же вешалка", "Подходит на цыпочках и трогает тень лапкой", "Зажмурился, потом хихикает", "Проша пальто: «Так это ты, моё пальто?»", "Шорох ткани, смешок"],
              ["4. Комната", "Проша, стул, печка, комод", "Идёт на ощупь вдоль стены и открывает ящик комода", "Насторожен, потом уверен", "Проша себе: «Стул... печка... комод. Всё на месте»", "Топот лапок, скрип ящика"],
              ["5. У комода", "Проша с фонариком", "Достаёт фонарик и включает его", "Прикусил губу, потом сияет", "Проша огоньку: «Привет, огонёк!»", "Щелчок фонарика"],
              ["6. Кухня, свет фонарика", "Проша с книгой", "Дочитывает страницу и сам выключает фонарик", "Спокоен, потом гордо улыбается", "Проша дому: «Спокойной ночи, дом!»", "Щелчок, сверчки за окном"],
            ]}
          />
          <p className={p}>Историю придумала нейросеть. Описания потом сократили, а три места поправили руками:</p>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-relaxed text-muted-foreground">
            <li><strong className="text-foreground">Вешалка появилась в первой сцене.</strong> В ответе она возникала только в третьей, и зритель не успел бы понять, откуда взялись рога</li>
            <li><strong className="text-foreground">Свеча и спички стали фонариком.</strong> Маленький зритель может повторить за героем</li>
            <li><strong className="text-foreground">В финале вместо морали действие.</strong> Раньше Проша объяснял: «Темнота - это просто мой дом без света». Теперь он сам выключает фонарик</li>
          </ul>
          <p className={p}>Проверка шла не в Алисе и не в GigaChat. Ваша нейросеть может ответить иначе и забыть про часть условий. Поэтому ответ всегда перечитывают, и вопросы для этого есть ниже</p>

          <h2 className={h2}>Как придумать сценарий для мультика, когда есть только герой</h2>
          <p className={p}>Начните со страха или с большого желания героя, а потом устройте ему из-за этого неприятность. Ёжик боится темноты, значит, гаснет свет. Вот ещё три пары, которые можно вписать в запрос:</p>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-relaxed text-muted-foreground">
            <li>Щенок не любит оставаться один, а хозяева закрыли за собой дверь</li>
            <li>Девочка обещала бабушке испечь пирог и перепутала соль с сахаром</li>
            <li>Снеговик подружился с котом, а кота на ночь забирают в тёплый дом</li>
          </ul>
          <p className={p}>Дальше история держится на шести ступеньках, по одной на сцену:</p>
          <ol className="mt-4 list-decimal space-y-3 pl-6 leading-relaxed text-muted-foreground">
            <li>Случилась беда</li>
            <li>Герой испугался или понял всё неправильно</li>
            <li>Ошибка раскрылась, и стало немного легче</li>
            <li>Герой пробует сам</li>
            <li>У него получается</li>
            <li>Он сам делает то, чего в начале боялся или не мог</li>
          </ol>
          <p className={p}>Сравните у Проши первую и последнюю сцены. Там и там темно, но сначала свет погас сам, а в конце его выключил ёжик. По такой паре зритель сам видит, что герой изменился</p>

          <h2 className={h2}>Шаблон сцены и пять вопросов для проверки</h2>
          <p className={p}>Скопируйте шаблон в документ и повторите часть «Сцена» столько раз, сколько у вас сцен:</p>
          <Code>{`Герой:
Чего он боится или хочет:
Что случилось:
Чем закончится:

Сцена 1
Место и время суток:
Кто в кадре:
Что делает:
Лицо сначала:
Лицо потом:
Реплика, кто и кому говорит:
Звук:`}</Code>
          <p className={p}>Когда всё заполнено, пройдите каждую сцену по этой таблице. Примеры в ней из моих мультиков, кроме двух последних строк:</p>
          <Table
            head={["Вопрос к сцене", "Как выглядит ошибка", "Что сделать"]}
            rows={[
              ["Понятна ли реплика, если прочитать её вслух отдельно от соседних?", "«Ну когда моя машина?» Чего ждёт клиентка, непонятно", "Договорить мысль: «Ну когда моя машина будет готова?»"],
              ["Герой обращается к тому, на кого смотрит?", "Девочка протягивает баночку маме, а говорит «Пап»", "Поменять обращение: «Мам, смотри!»"],
              ["Поймёт ли зритель шутку без вашей подсказки?", "Героиня говорит о двух помощниках, а видно только одного", "Показать второго в кадре до этой реплики"],
              ["Меняется ли у героя лицо?", "Весь мультик одна и та же улыбка", "Вписать, каким оно было до события и стало после"],
              ["Помещается ли речь в сцену?", "Больше 20 слов на 10 секунд", "Разделить на две сцены или часть слов заменить действием"],
            ]}
          />
          <p className={p}>Проще всего исправлять, пока это текст. Баночку и «Пап» я заметила уже в готовом клипе, и его пришлось делать заново</p>
          <p className={p}>А про помощников было так. В первой версии сценария «А кто из них богаче?» героиню спрашивали, как она успевает заниматься бизнесом. Она отвечала: «У меня два помощника. Один носит сумки, второй отвечает клиентам!» Я прочитала и сама не поняла, что за два помощника. Во второй версии на крыше машины появился телефон, где ИИ-помощник переписывается с клиентом, и героиня теперь прямо говорит, что клиентам отвечает он. Всего версий сценария вышло шесть (и это нормально)</p>
          <figure className="mt-6">
            <img src="/assets/cartoon-kto-bogache.webp" alt="Кадр мультика «А кто из них богаче?»: муж держит героиню на руках, сын сидит у него на плечах, рядом стоит вторая героиня" width={1280} height={720} loading="lazy" className="w-full rounded-2xl border border-border" />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">Первый помощник здесь виден сразу. Второго, в телефоне, пришлось показать отдельно</figcaption>
          </figure>

          <h2 className={h2}>Пишете с нейросетью: как оживить пресный ответ</h2>
          <p className={p}>Чаще всего скучно из-за общих слов в скобках. «Милый ёжик попал в беду» нейросети ничего не говорит. Напишите, чего герой боится, где он сейчас и что сломалось, потерялось или погасло</p>
          <p className={p}>Не нравится одна сцена - не переписывайте всё. Ответьте в том же чате, номер поставьте свой:</p>
          <p className={p}>«Сцена 2 предсказуемая. Предложи для неё три других поворота: герой ошибается, и эту ошибку видно в кадре без объяснений. Остальные сцены не меняй»</p>
          <p className={p}>Для Проши пришло три варианта. В одном лунный свет бросает на стену ещё и тень самого ёжика, и он говорит себе: «Их двое! И второй колючий!» Зритель уже понял, кто там второй, а Проша ещё нет&nbsp;)</p>

          <h2 className={h2}>Пишете с ребёнком: кто что делает</h2>
          <p className={p}>Пусть ребёнок ответит на три вопроса: кто герой, что с ним случилось и чем всё кончилось. Записывайте его словами, даже если там дракон работает в пекарне. Раскладывать по столбцам будете вы</p>
          <p className={p}>Для столбца с лицом попросите ребёнка показать, как герой испугался и как обрадовался. Что увидите, то и записывайте: «рот открыл, плечи поднял». По такой записи рисовать легче, чем по слову «испугался»</p>

          <h2 className={h2}>Нужен мультик без слов</h2>
          <p className={p}>Тогда историю держат действие, лицо и звук. В запросе уберите всё от «В каждой сцене» до «кто и кому говорит» и вставьте на это место:</p>
          <p className={p}>«Мультик без слов: столбец реплик оставь пустым, всё показывают действие, лицо и звук. В каждой сцене не больше двух действий»</p>
          <p className={p}>Историю Проши нейросеть пересказала и так, столбец реплик пришёл пустым. Страшно там из-за звуков и теней: воет ветер, ветка скрипит по стеклу, а её тень на стене похожа на когтистую лапу</p>
          <p className={p}>Потом расскажите историю кому-нибудь, глядя только в столбец «Что делает». Человек запутался - в этом месте не хватает действия</p>

          <h2 className={h2}>Нужен мультик для своего дела</h2>
          <p className={p}>Сначала беда героя, а ваше дело появляется, когда зритель за него уже переживает. Добавьте в конец запроса строку:</p>
          <p className={p}>«Моё дело: [чем вы занимаетесь]. Покажи его не раньше четвёртой сцены, без цен и рекламных слов»</p>
          <p className={p}>На проверке героиней была Рита из цветочного киоска: забыла про день рождения мамы, а все букеты проданы. Она находит сломанную розу, собирает букетик в чашку и только в четвёртой сцене вызывает доставку цветов. Подарок Рита сделала сама, доставка ей помогла</p>
          <p className={p}>Какие ещё видео подойдут для вашего дела, посмотрите на странице <a href="/ai-video-dlya-biznesa/" className={a}>AI-видео для бизнеса</a>. А когда надо показать сам товар, история может и не понадобиться, для этого есть <a href="/reklamnye-roliki/" className={a}>рекламные ролики</a></p>

          <h2 className={h2}>Сценарий готов: что дальше</h2>
          <p className={p}>Пора рисовать. Как сделать, чтобы герой был похож на себя во всех сценах, и как собрать картинки в ролик, я показала в гайде <a href="/gaidy/multik-s-pomoshchyu-neyroseti/" className={a}>как сделать мультик с помощью нейросети</a></p>
          <p className={p}>Когда сценарии нужны каждую неделю, писать их по одному становится тяжело. Прочитайте, <a href="/gaidy/ii-kontent-zavod/" className={a}>что такое ИИ контент-завод</a> и какую часть этой работы он берёт на себя</p>

          <h2 className={h2}>Частые вопросы</h2>
          <div className="mt-5 space-y-6">
            {faq.map(([q, ans]) => (
              <section key={q}>
                <h3 className="text-lg font-semibold">{q}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{ans}</p>
              </section>
            ))}
          </div>

          <h2 className={h2}>Когда идея есть, а первая сцена не идёт</h2>
          <Cta href="https://t.me/Vikey_shel" label="Написать мне в Telegram">
            <p className="leading-relaxed">Начните с того, что уже сломалось, погасло или потерялось, а знакомство с героем оставьте на вторую сцену. Всё равно не идёт - пришлите мне идею в паре строк, подскажу, с какой сцены начать. А когда хочется сначала увидеть, во что превращается такая таблица, посмотрите мультик «Торты» целиком на странице <a href="/kontent-zavod/" className={a}>контент-завода</a></p>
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
