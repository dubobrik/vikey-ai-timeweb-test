import { createFileRoute } from "@tanstack/react-router";

// Запросы Вордстата (Россия, 20.11-19.12.2026): seo/reklamnye-roliki/wordstat-2312.md
// title: «создание рекламного ролика» 7 014 · H1: «рекламный ролик нейросеть» 572
// description: «видео для карточки товара» 739 · FAQ: «заказать рекламный ролик» 388, «рекламные ролики духов» 125
// 24.12: «видео для косметики» 2 031, «рекламный ролик косметики» 288 (seo/reklamnye-roliki/wordstat-kosmetika-2412.md)
const PAGE_URL = "https://chelovek-neiroset.ru/reklamnye-roliki/";
const PAGE_TITLE = "Создание рекламного ролика с помощью ИИ на заказ | Vikey AI";
const PAGE_DESC =
  "Создание рекламных роликов с помощью нейросети: видео для карточки товара на Wildberries и Ozon, для Reels и сайта без съёмки и студии. Примеры: ролик духов и видео для косметики.";
const OG_IMAGE = "https://chelovek-neiroset.ru/assets/reklama-dukhi-specii-bergamot-laym.webp";
const VIDEO = "/assets/reklama-dukhi-specii-bergamot-laym.mp4";
const POSTER = "/assets/reklama-dukhi-specii-bergamot-laym.webp";

export const Route = createFileRoute("/reklamnye-roliki")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESC },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESC },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: AdVideosPage,
});

const cosmeticVideos: { src: string; poster: string; title: string; text: string; label: string }[] = [
  {
    src: "/assets/reklama-kosmetika-5-shagov.mp4",
    poster: "/assets/reklama-kosmetika-5-shagov.webp",
    title: "Вариант 1. Пять шагов ухода",
    text: "Каждое средство набора по порядку нанесения: название, действие и как наносить. Флаконы вырезаны с фото и поставлены на чистый фон, в конце продавец с набором в руках. 28 секунд.",
    label: "Рекламный ролик набора косметики: пять шагов ухода по порядку",
  },
  {
    src: "/assets/reklama-kosmetika-nanesenie.mp4",
    poster: "/assets/reklama-kosmetika-nanesenie.webp",
    title: "Вариант 2. Как наносить",
    text: "Девушка наносит средства по шагам, в фокусе флакон и этикетка, а не лицо. Кадры нарисованы и оживлены в AI-видео, в конце продавец с набором. 25 секунд.",
    label: "Рекламный ролик косметики: девушка наносит средства набора по шагам",
  },
];

const caseSteps: [string, string][] = [
  ["Образец", "Обычный флакон-шарик на 50 мл, 4 фото на телефон. Толстое стекло и тяжёлое дно уже выглядели дорого, их оставили."],
  ["3 варианта флакона и 4 знака", "Шарик заменён на распылитель, бумажная этикетка на гравировку прямо на стекле. Выбор пал на медный колпачок и знак «капля с листом»."],
  ["5 стартовых кадров", "Свет по стеклу, всплеск лайма, распылитель, крупный план знака и финальный кадр. Во всех кадрах один и тот же флакон."],
  ["Оживление в AI-видео", "Каждый кадр стал клипом. Варианты с браком, например со вторым знаком на стекле, отсеяны по кадрам и переделаны."],
  ["Монтаж под музыку", "Склейки на удары музыки, плавные переходы, в конце ноты аромата. Ролик на 17 секунд в двух версиях: 9:16 и 3:4."],
];

const includes = [
  "Идея и раскадровка под товар и площадку",
  "Образ товара или упаковки, если нужен новый дизайн",
  "Стартовые кадры в одном стиле",
  "AI-видео по каждому кадру",
  "Проверка по кадрам: без лишних надписей, второго товара и искажений",
  "Монтаж под музыку и подписи",
  "Версии под Reels, VK Клипы, сайт и карточку товара",
];

const needFromYou = [
  "Фото товара с 2-4 сторон, можно на телефон",
  "Что за товар и для кого он",
  "Где будет ролик: маркетплейс, соцсети, сайт",
  "Пожелания по стилю или примеры роликов, которые нравятся",
  "Музыка, если у вас есть своя",
];

const faqs: [string, string][] = [
  [
    "Можно ли сделать рекламный ролик без съёмки?",
    "Да. Ролик духов на этой странице сделан по 4 фото образца на телефон, без студии, фотографа и предметной съёмки.",
  ],
  [
    "Как заказать рекламный ролик?",
    "Напишите в Telegram, WhatsApp или MAX: что за товар и где будет ролик. Пришлите фото товара. Я предложу идею и раскадровку, и после вашего согласия начну работу.",
  ],
  [
    "Подойдёт ли ролик для Wildberries и Ozon?",
    "Делаю версию 3:4 для карточки товара и вертикальную 9:16 для Reels и VK Клипов. Длину и размер сверяю с требованиями площадки перед монтажом.",
  ],
  [
    "Можно ли изменить дизайн товара в ролике?",
    "Да, как с флаконом: другой колпачок, распылитель вместо шарика, свой знак. Для товара, который уже продаётся, показываем его настоящий вид, чтобы покупатель получил то, что видел в ролике.",
  ],
  [
    "Можно ли сделать рекламные ролики духов и косметики?",
    "Да. Для духов и косметики хорошо работают крупные планы стекла, капли, распылитель и ноты аромата в кадре, как в примере выше.",
  ],
  [
    "Чем рекламный ролик отличается от AI-видео для бизнеса?",
    "Рекламный ролик показывает товар и продаёт его. AI-видео для бизнеса шире: цифровые аватары, видео для соцсетей, презентации.",
  ],
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <h2 className="max-w-4xl text-2xl font-bold sm:text-3xl md:text-4xl">{title}</h2>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

const MAX_URL = "https://max.ru/u/f9LHodD0cOKqFcs6UZJNI7fMntxJ8xCv4X4bwued0XRebPD3LFvJ6CgS3cA";

function AdVideosPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="border-b border-border bg-background/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="/" className="text-base font-bold sm:text-lg">Студия Vikey AI</a>
          <a href="/#contact" className="min-h-11 rounded-lg bg-gradient-primary px-4 py-3 text-xs font-semibold text-primary-foreground sm:text-sm">Обсудить ролик</a>
        </div>
      </header>
      <main>
        <section className="bg-hero">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="min-w-0">
              <p className="mb-4 text-sm font-semibold text-neon">Рекламные ролики · Товары · Маркетплейсы</p>
              <h1 className="break-words font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">Рекламные ролики с помощью нейросети для товаров и бизнеса</h1>
              <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground sm:text-lg">
                Делаю рекламный ролик по фото товара: продумываю образ, рисую кадры, оживляю их в AI-видео и монтирую под музыку. Готовлю версии для Reels, сайта и карточки товара на маркетплейсе.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="/#contact" className="min-h-11 rounded-lg bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Заказать ролик</a>
                <a href="#primer" className="min-h-11 rounded-lg border border-border bg-card/60 px-5 py-3 text-sm font-semibold">Смотреть пример</a>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[280px] overflow-hidden rounded-2xl border border-border bg-black shadow-card">
              <video
                src={VIDEO}
                poster={POSTER}
                controls
                playsInline
                muted
                loop
                preload="metadata"
                width={720}
                height={1280}
                className="block h-auto w-full"
                aria-label="Рекламный ролик духов «Специи, бергамот, лайм», сделанный с помощью нейросети"
              />
            </div>
          </div>
        </section>

        <section id="primer" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
            <h2 className="max-w-4xl text-2xl font-bold sm:text-3xl md:text-4xl">Пример: рекламный ролик духов из обычного флакона за 5 шагов</h2>
            <p className="mt-6 max-w-4xl leading-relaxed text-muted-foreground">
              Задача: показать флакон дорогих духов с нотами специй, бергамота и лайма. Готового флакона не было, был только образец другой формы.
            </p>
            <ol className="mt-8 grid gap-4 md:grid-cols-5">
              {caseSteps.map(([title, body], i) => (
                <li key={title} className="rounded-2xl border border-border bg-card p-5">
                  <div className="mb-3 font-display text-2xl font-bold text-gradient">{i + 1}</div>
                  <div className="font-semibold">{title}</div>
                  <p className="mt-2 text-sm text-muted-foreground">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="kosmetika" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
            <h2 className="max-w-4xl text-2xl font-bold sm:text-3xl md:text-4xl">Рекламный ролик косметики: 2 варианта для набора ухода</h2>
            <p className="mt-6 max-w-4xl leading-relaxed text-muted-foreground">
              Задача: показать дорожный набор корейской косметики из 5 средств и объяснить, в каком порядке их наносить. Были фото набора на телефон и снимки с сайта производителя. Сделала два видео для косметики под Reels и VK Клипы, без цены, только о том, как работает набор.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {cosmeticVideos.map((v) => (
                <figure key={v.src} className="rounded-2xl border border-border bg-card p-4">
                  <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-xl bg-black">
                    <video
                      src={v.src}
                      poster={v.poster}
                      controls
                      playsInline
                      preload="none"
                      width={720}
                      height={1280}
                      className="block h-auto w-full"
                      aria-label={v.label}
                    />
                  </div>
                  <figcaption className="mt-4">
                    <div className="font-semibold">{v.title}</div>
                    <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="konfety" className="border-t border-border">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="min-w-0">
              <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">Рекламный ролик конфет: сюжет «Три часа дня»</h2>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                Задача: показать вкус колы через историю, а не через список свойств. Героиня скучает в сером офисе, вместо булочки берёт конфеты без сахара, и вокруг взлетает кола со льдом, а офис превращается в летнюю вечеринку.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                <li>Коробочка перенесена с фото на телефон, фон с фото не использован.</li>
                <li>6 сцен с одной героиней: сначала кадры, потом AI-видео по каждому.</li>
                <li>В начале тихо и тикают часы, музыка вступает на взрыве колы.</li>
                <li>19 секунд, вертикальный формат для Reels и VK Клипов.</li>
              </ul>
              <p className="mt-6 text-xs text-muted-foreground">Собственная творческая работа студии, не заказ производителя.</p>
            </div>
            <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl border border-border bg-black shadow-card">
              <video
                src="/assets/reklama-konfety-kola.mp4"
                poster="/assets/reklama-konfety-kola.webp"
                controls
                playsInline
                preload="none"
                width={720}
                height={1280}
                className="block h-auto w-full"
                aria-label="Рекламный ролик конфет со вкусом колы, сделанный с помощью нейросети"
              />
            </div>
          </div>
        </section>

        <Section title="Видео для карточки товара на Wildberries и Ozon">
          <p className="max-w-4xl leading-relaxed text-muted-foreground">
            Тот же ролик собираю в формате 3:4 для карточки товара и в вертикальном 9:16 для Reels и VK Клипов. Видео в карточке показывает товар в движении: свет на упаковке, как работает распылитель или крышка, какой товар в руке.
          </p>
        </Section>

        <Section title="Что входит в создание рекламного ролика">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {includes.map((item) => (
              <div key={item} className="rounded-xl border border-border bg-card/60 p-4 text-sm">{item}</div>
            ))}
          </div>
        </Section>

        <Section title="Что нужно от вас для начала">
          <ul className="grid gap-3 sm:grid-cols-2">
            {needFromYou.map((item) => (
              <li key={item} className="rounded-xl border border-border bg-card/60 p-4 text-sm">{item}</li>
            ))}
          </ul>
        </Section>

        <Section title="Сколько стоит рекламный ролик">
          <p className="max-w-4xl leading-relaxed text-muted-foreground">
            Стоимость зависит от длины ролика, числа сцен, нужен ли новый дизайн товара и сколько версий под площадки. Калькулятор покажет предварительную оценку.
          </p>
          <a href="/#calc" className="mt-5 inline-flex min-h-11 items-center font-semibold text-neon">Оценить задачу →</a>
        </Section>

        <Section title="Другие AI-видео">
          <p className="max-w-4xl leading-relaxed text-muted-foreground">
            Кроме рекламы товаров делаю видео с цифровыми аватарами, ролики для соцсетей и мультфильмы про бизнес.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            <a href="/ai-video-dlya-biznesa/" className="inline-flex min-h-11 items-center font-semibold text-neon">AI-видео для бизнеса →</a>
            <a href="/#multiki" className="inline-flex min-h-11 items-center font-semibold text-neon">AI-мультфильмы →</a>
          </div>
        </Section>

        <Section title="Частые вопросы о рекламных роликах">
          <div className="max-w-4xl space-y-3">
            {faqs.map(([question, answer]) => (
              <details key={question} className="rounded-xl border border-border bg-card/60 p-5">
                <summary className="cursor-pointer font-semibold">{question}</summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </Section>

        <Section title="Нужен рекламный ролик для товара?">
          <p className="max-w-3xl leading-relaxed text-muted-foreground">
            Пришлите фото товара и напишите, где будет ролик. Предложу идею и раскадровку.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="https://t.me/Vikey_shel" target="_blank" rel="noopener noreferrer" className="min-h-11 rounded-lg bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Telegram</a>
            <a href="https://wa.me/79081747077" target="_blank" rel="noopener noreferrer" className="min-h-11 rounded-lg border border-border px-5 py-3 text-sm font-semibold">WhatsApp</a>
            <a href={MAX_URL} target="_blank" rel="noopener noreferrer" className="min-h-11 rounded-lg border border-border px-5 py-3 text-sm font-semibold">MAX</a>
            <a href="/#calc" className="min-h-11 rounded-lg border border-border px-5 py-3 text-sm font-semibold">Калькулятор</a>
          </div>
        </Section>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground"><a href="/">На главную Vikey AI →</a></div>
      </footer>
    </div>
  );
}
