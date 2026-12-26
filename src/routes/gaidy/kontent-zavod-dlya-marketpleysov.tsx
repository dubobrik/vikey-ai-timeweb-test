import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

// Текст: .business/marketing/seo/stati/kontent-zavod-dlya-marketpleysov/draft.md (26.12.2026)
// Цену, внутренние имена скиллов и сервис оживления не называем
const PAGE_URL = "https://chelovek-neiroset.ru/gaidy/kontent-zavod-dlya-marketpleysov/";
const OG_IMAGE = "https://chelovek-neiroset.ru/vikey-og.jpg";
const H1 = "Карточки для маркетплейсов через ИИ контент-завод: от одного фото до трафика";
const PAGE_TITLE = "Карточки и контент-завод для WB и Ozon | Vikey AI";
const PAGE_DESC =
  "Как селлерам WB и Ozon собирать карточки, инфографику, предметные фото, видеообложки и внешний трафик через ИИ: риски возвратов и шаблон ТЗ на 5 слайдов";
const PUBLISHED = "2026-12-26";
const TG_DM = "https://t.me/Vikey_shel";

const faq: [string, string][] = [
  [
    "Можно ли загружать на WB и Ozon карточки, сделанные с помощью нейросети?",
    "Главное требование площадок - чтобы товар на картинке соответствовал тому, что получит покупатель, и не нарушал авторские права и правила оформления. Всегда проверяйте актуальные правила категории в личном кабинете, а цвет, форму и текст на упаковке сверяйте с живым образцом",
  ],
  [
    "Подойдёт ли одно фото с телефона для всей карточки?",
    "Для предметного фона и первых тестов - да, если снимок сделан при хорошем дневном свете, без теней и мыла. Для показа текстуры, обратной стороны упаковки и мелких деталей лучше сделать 3-4 живых ракурса",
  ],
  [
    "Как не получить лишние возвраты из-за красивого фона?",
    "Не меняйте саму геометрию и оттенок товара, подписывайте реальные размеры в сантиметрах или миллилитрах и хотя бы на одном слайде показывайте живое фото без сильной обработки",
  ],
  [
    "Обязательно ли делать видеообложку для каждой карточки?",
    "Нет. Начать разумнее с 3-5 самых маржинальных или ходовых артикулов, где видео действительно помогает показать товар в движении или с разных сторон, и сравнить кликабельность до и после",
  ],
  [
    "Что выгоднее для селлера: штатный дизайнер или контент-завод?",
    "Если вы ведёте 1-2 товара и меняете фото раз в полгода, дешевле заказать разовые карточки. Когда в работе регулярные новинки, тесты обложек, сезонные акции и внешний трафик, система снимает основную текучку, а человек остаётся на проверке качества и смысла",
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
      { "@type": "ListItem", position: 3, name: "Карточки для маркетплейсов", item: PAGE_URL },
    ],
  },
];

export const Route = createFileRoute("/gaidy/kontent-zavod-dlya-marketpleysov")({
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
  component: GuideKontentZavodMarketpleysy,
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

function GuideKontentZavodMarketpleysy() {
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
          <a href="/" className="hover:text-foreground">Главная</a> / <a href="/gaidy/" className="hover:text-foreground">Гайды</a> / <span>Карточки для маркетплейсов</span>
        </nav>

        <article>
          <h1 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">{H1}</h1>
          <p className="mt-3 text-xs text-muted-foreground">Виктория Шелих · <time dateTime={PUBLISHED}>26 декабря 2026</time></p>

          <p id="otvet" className="mt-6 text-lg leading-relaxed">
            На WB и Ozon одного удачного фото товара уже мало: продавцу нужны предметная съёмка, инфографика, видеообложка, ответы на вопросы, тексты и внешний трафик. ИИ контент-завод закрывает эти повторяющиеся задачи по одному исходному снимку с телефона, а человек проверяет цвет, упаковку и характеристики до загрузки в кабинет
          </p>
          <p className={p}>Начните с одного ходового артикула:</p>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed text-muted-foreground">
            <li>Снимите товар при дневном свете без бликов (этикетка должна читаться)</li>
            <li>Соберите структуру слайдов через <a href="#shablon" className={a}>готовый шаблон ТЗ</a> ниже</li>
            <li>Выберите из <a href="#zadachi" className={a}>таблицы задач</a> две самые дорогие для вас сейчас (обычно это предметные фото и инфографика) и проверьте результат на одном товаре</li>
          </ol>

          <h2 id="zadachi" className={h2}>Что селлеру можно отдать ИИ контент-заводу</h2>
          <p className={p}>Ниже не абстрактный список профессий, а конкретные задачи продавца на маркетплейсах, которые чаще всего съедают бюджет на студии и дизайнеров</p>
          <Table
            head={["Задача селлера", "Что вы даёте системе", "Что получаете на выходе", "Что проверяет человек"]}
            rows={[
              ["Предметная фотосессия", "1-2 чётких фото товара на телефон + пожелание по фону (ванная, кухня, стол, природа)", "Серия кадров в разных сценах без аренды студии и фотографа", "Совпадение цвета, пропорций и текста на этикетке"],
              ["Карточки и инфографика", "Фото товара + список реальных плюсов и вопросов покупателей", "Главный слайд и 4-6 слайдов с понятными подписями и акцентами", "Цифры, размеры, состав и отсутствие опечаток"],
              ["Варианты слайдов для тестов", "Готовую карточку, у которой низкий клик", "2-3 обновлённых варианта обложки с другим фоном и заголовком", "Соответствие правилам площадки"],
              ["Видеообложка и рекламный ролик", "Фото флакона, коробки или товара + короткий сценарий", "Короткий ролик для карточки, Reels, Shorts или ВК Клипов", "Плавность кадра и чтобы не «плыл» логотип"],
              ["Разбор отзывов и вопросов", "Выгрузку 20-30 последних отзывов без имён покупателей", "Список частых причин возвратов и идеи, что вынести на слайды", "Факты о товаре и вежливость ответов"],
              ["Внешний трафик", "Карточку товара и 3 главные боли покупателя", "Черновики постов, каруселей и сценариев роликов для соцсетей", "Обещания и ссылки на артикул"],
              ["Статьи под поиск Яндекса", "Частые вопросы покупателей (как выбрать, чем отличается)", "Гайд для сайта или блога, который приводит покупателей из поиска", "Точность характеристик"],
              ["Аналитика карточек", "Цифры кликов, корзин и выкупа по артикулам за месяц", "Подсказки, какие обложки и формулировки стоит масштабировать", "Выводы с учётом остатков и цены"],
            ]}
          />
          <figure className="mt-8">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/assets/reklama-dukhi-specii-bergamot-laym.webp"
              className="w-full rounded-2xl border border-border bg-card"
            >
              <source src="/assets/reklama-dukhi-specii-bergamot-laym.mp4" type="video/mp4" />
            </video>
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">Мини-видео из одного фото флакона духов: пример ролика для видеообложки WB/Ozon и Reels</figcaption>
          </figure>
          <p className={p}>Если хотите посмотреть, как короткий рекламный ролик собирается из обычного фото флакона духов, загляните на страницу <a href="/reklamnye-roliki/" className={a}>рекламные ролики с помощью нейросети</a>. А общий принцип работы всей системы от идеи до выкладки разобран в гайде <a href="/gaidy/ii-kontent-zavod/" className={a}>что такое ИИ контент-завод</a></p>

          <h2 className={h2}>Где нейросеть подставляет селлера под возвраты и штрафы</h2>
          <p className={p}>В товарном бизнесе красивая картинка без проверки стоит дороже, чем скучная: покупатель получает коробку, видит несоответствие и оформляет возврат</p>
          <p className={p}>Четыре вещи всегда проверяют глазами до загрузки в личный кабинет WB или Ozon:</p>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-relaxed text-muted-foreground">
            <li><strong className="text-foreground">Этикетка, логотип и штрих-коды.</strong> При генерации фона или видеообложки буквы на банке или коробке могут искажаться. Всегда сравнивайте готовый кадр с реальным фото в руке</li>
            <li><strong className="text-foreground">Цвет и фактура товара.</strong> Нейросеть любит «подкрутить» свет так, что бежевый плед становится персиковым, а матовый пластик выглядит глянцевым. Это прямой путь к отзывам «на фото другое»</li>
            <li><strong className="text-foreground">Характеристики, состав и сертификаты.</strong> Никогда не просите модель «придумай преимущества» без вашего списка фактов. Она легко допишет водонепроницаемость, натуральный состав или гипоаллергенность, которых нет на упаковке</li>
            <li><strong className="text-foreground">Масштаб товара.</strong> Крем 50 мл на сгенерированном столе может выглядеть как литровая банка, а маленькая щётка - как швабра. Если размер важен, всегда добавляйте на слайд точные сантиметры или сравнение с реальным предметом</li>
          </ul>
          <p className={p}>Отдельно помните про живые кадры: для одежды, обуви и товаров «до/после» реальные фото посадки и фактуры на человеке вызывают больше доверия, чем полностью нарисованные сцены</p>

          <h2 className={h2}>С чего начать: связка под вашу ситуацию на маркетплейсе</h2>
          <Table
            head={["Ваша ситуация", "Первые 2 задачи", "Что отложить на потом"]}
            rows={[
              ["Выводите новый товар, бюджет на студию ограничен", "Предметная фотосессия + Карточки и инфографика", "Внешний трафик и статьи"],
              ["Карточка давно висит, но мало кликов в поиске", "Варианты обложки для тестов + Видеообложка", "Широкая сетка постов"],
              ["В каталоге 50+ артикулов и всё тормозится на дизайне", "Инфографика + Унификация стиля по шаблонам", "Сложные сюжетные ролики"],
              ["На площадке высокая конкуренция и цена клика", "Внешний трафик (короткие ролики) + Статьи под поиск", "Ещё одна переделка старых фото"],
            ]}
          />
          <figure className="mt-8">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/assets/reklama-kosmetika-5-shagov.webp"
              className="mx-auto w-full max-w-sm rounded-2xl border border-border bg-card"
            >
              <source src="/assets/reklama-kosmetika-5-shagov.mp4" type="video/mp4" />
            </video>
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">Мини-видео набора косметики: крупный товар и один ясный вопрос вместо перегруза текста</figcaption>
          </figure>
          <p className={p}>Если пока не понимаете, какие роли вообще бывают в системе помимо карточек и видео, посмотрите разбор на примере другой ниши - <a href="/gaidy/kogo-zamenyaet-kontent-zavod/" className={a}>10 ролей контент-завода</a></p>

          <h2 id="shablon" className={h2}>Шаблон: ТЗ на карточку из 5 слайдов без выдуманных фактов</h2>
          <p className={p}>Скопируйте запрос, вставьте реальные характеристики и 5-10 вопросов покупателей из кабинета - получите понятную структуру для дизайнера или нейросети. Шаблон работает отдельно от статьи, к нему удобно возвращаться при запуске каждого нового артикула</p>
          <Code>{`Мой товар: [название, категория, площадка WB / Ozon].
Подтверждённые факты (другие придумывать нельзя):
- размер / объём / вес: [...]
- состав / материал: [...]
- комплектация: [...]
- для кого и какую задачу решает: [...]

Частые вопросы и страхи покупателей из отзывов:
1. [...]
2. [...]
3. [...]

Собери структуру карточки из 5 слайдов (обложка + 4 внутренних):
- Для каждого слайда напиши: короткий заголовок до 6 слов, 2-3 коротких тезиса
  и что должно быть показано на картинке.
- На первом слайде оставь только главную выгоду и сам товар крупно, без перегруза.
- Закрой 3 страха из списка выше на слайдах 2-4.
- Не используй слова «хит», «лучший», «премиум», «эксклюзивный» и не придумывай
  сертификаты, гарантии или скидки, которых нет в списке фактов.`}</Code>

          <h2 className={h2}>Что почитать рядом</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-muted-foreground">
            <li>Как делать ролики по фото товара - <a href="/reklamnye-roliki/" className={a}>рекламные ролики с помощью нейросети</a> и <a href="/ai-video-dlya-biznesa/" className={a}>AI-видео для бизнеса</a></li>
            <li>Визуал и креативы под карточки и рекламу - <a href="/ai-kreativy-dlya-biznesa/" className={a}>AI-креативы для бизнеса</a></li>
            <li>Как настроить систему целиком под свой бренд - <a href="/kontent-zavod/" className={a}>контент-завод под ключ</a></li>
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

          <h2 className={h2}>Когда хотите собрать карточки и ролики без студии</h2>
          <Cta href={TG_DM} label="Написать мне в Telegram">
            <p className="leading-relaxed">Напишите мне в Telegram пару строк: какой товар продаёте на WB или Ozon и сколько артикулов сейчас в работе. Посмотрю на задачу и подскажу, какие шаги проще закрыть через систему, а где лучше оставить живую съёмку</p>
            <p className="mt-3 text-sm text-muted-foreground">Как я её настраиваю и что она делает: <a href="/kontent-zavod/" className={a}>страница контент-завода</a></p>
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
