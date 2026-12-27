import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

// Текст: .business/marketing/seo/stati/kontent-zavod-dlya-agentstv/draft.md (27.12.2026)
// Цену, внутренние имена скиллов и сервис оживления не называем
const PAGE_URL = "https://chelovek-neiroset.ru/gaidy/kontent-zavod-dlya-agentstv/";
const OG_IMAGE = "https://chelovek-neiroset.ru/vikey-og.jpg";
const H1 = "ИИ контент-завод для SMM-агентств: как вести больше клиентов без хаоса в правках";
const PAGE_TITLE = "Контент-завод для SMM-агентств и продакшенов | Vikey AI";
const PAGE_DESC =
  "Как SMM-агентству и продакшену встроить ИИ контент-завод на 5-15 клиентов: все 10 ролей, разделение проектов, защита данных, план пилота и паспорт голоса";
const PUBLISHED = "2026-12-27";
const TG_DM = "https://t.me/Vikey_shel";

const faq: [string, string][] = [
  [
    "Нужно ли говорить клиенту, что агентство использует ИИ?",
    "Клиента обычно интересуют не инструменты, а результат, сроки, точность фактов и сохранность его данных. Когда в тексте нет ошибок, выдуманных цифр и «пластикового» стиля, а данные защищены правилами NDA, сам способ подготовки черновиков остаётся внутренней кухней агентства",
  ],
  [
    "Кто в агентстве должен управлять контент-заводом?",
    "На практике лучше работает роль редактора-приёмщика (им часто становится старший SMM-специалист или аккаунт). Он ставит задачи по паспорту клиента, отбрасывает слабые варианты и отвечает за финальный вид перед отправкой заказчику",
  ],
  [
    "Можно ли отдавать в систему один и тот же промпт для всех клиентов?",
    "Не стоит. Одинаковая инструкция для всех проектов быстро даёт однотипные тексты и структуру, из-за чего каналы разных клиентов становятся похожи друг на друга. Общим остаётся только каркас процесса, а примеры, запреты и вопросы всегда свои",
  ],
  [
    "Что делать, если клиент уходит?",
    "Заранее решите, что остаётся у агентства, а что передаётся клиенту: обычно его материалы, готовые посты и фото принадлежат заказчику, а внутренние шаблоны и настройка самой системы остаются в агентстве",
  ],
  [
    "Подойдёт ли это маленькому SMM-специалисту на 2-3 проектах?",
    "Да, даже на 2-3 клиентах отдельные папки и паспорта голоса заметно экономят нервы: вы перестаёте путать акценты разных ниш и быстрее собираете еженедельные планы",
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
      { "@type": "ListItem", position: 3, name: "Контент-завод для SMM-агентств", item: PAGE_URL },
    ],
  },
];

export const Route = createFileRoute("/gaidy/kontent-zavod-dlya-agentstv")({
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
  component: GuideKontentZavodAgentstva,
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

function GuideKontentZavodAgentstva() {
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
          <a href="/" className="hover:text-foreground">Главная</a> / <a href="/gaidy/" className="hover:text-foreground">Гайды</a> / <span>Контент-завод для SMM-агентств</span>
        </nav>

        <article>
          <h1 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">{H1}</h1>
          <p className="mt-3 text-xs text-muted-foreground">Виктория Шелих · <time dateTime={PUBLISHED}>27 декабря 2026</time></p>

          <p id="otvet" className="mt-6 text-lg leading-relaxed">
            Когда агентство ведёт одного клиента, нейросети помогают сами по себе: менеджер открыл чат, написал пост, поправил и выложил. Когда клиентов становится пять или пятнадцать, обычные чаты превращаются в кашу: тон кофейни уезжает в аккаунт клиники, одни и те же заголовки повторяются у разных заказчиков, а на проверку уходит больше времени, чем раньше на написание
          </p>
          <p className={p}>
            ИИ контент-завод для агентства отличается от решения для одного бизнеса одной вещью: у каждого клиента своя отдельная папка со своими правилами, примерами, запретами и доступами. Система готовит черновики, нарезки и варианты, а аккаунт-менеджер или редактор только выбирает и проверяет перед отправкой заказчику
          </p>
          <p className={p}>Начните с одного не самого сложного клиента:</p>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed text-muted-foreground">
            <li>Заведите для него отдельный <a href="#shablon" className={a}>паспорт голоса</a> по шаблону ниже</li>
            <li>Передайте в систему только повторяющуюся часть (см. <a href="#roli" className={a}>все 10 ролей</a>)</li>
            <li>Оставьте за живым человеком стратегию, созвоны с клиентом и финальное «ок» до публикации</li>
          </ol>

          <h2 className={h2}>Почему обычные нейросети ломают процессы в SMM-продакшене</h2>
          <p className={p}>На практике агентства упираются не в «плохой текст», а в пять операционных проблем, которые не видно на одном проекте:</p>
          <Table
            head={["Проблема агентства", "Как это выглядит при 5-15 клиентах", "Что меняет контент-завод"]}
            rows={[
              ["Смешение стилей", "Клиент-юрист получает лёгкие эмодзи, как у салона красоты, потому что менеджер писал их в одном окне", "У каждого клиента своя папка, голос и стоп-слова"],
              ["Утечка между клиентами", "Таблицу с вопросами или черновик запуска случайно цитируют в соседнем проекте", "Разные проекты не видят файлы друг друга"],
              ["«Угадай, что я хочу» от новичка", "Новый контент-менеджер месяц учится писать под бренд, всё равно приносит мимо", "Готовые правила и эталонные тексты лежат в папке клиента с первого дня"],
              ["Узкое горлышко в согласовании", "Клиент неделю не отвечает на 12 постов, а команда простаивает", "Система сразу собирает пакет на согласование с понятными вариантами обложек и заголовков"],
              ["Раздутая команда на текучке", "Чтобы взять ещё 3 проекта, приходится нанимать отдельного копирайтера, дизайнера и монтажёра", "Один редактор ведёт больше проектов, потому что не делает черновую работу руками"],
            ]}
          />
          <figure className="mt-8">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/assets/kontent-zavod-pervyy-ekran.webp"
              className="w-full rounded-2xl border border-border bg-card"
            >
              <source src="/assets/kontent-zavod-pervyy-ekran.mp4" type="video/mp4" />
            </video>
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">Мини-видео: как выглядит работа настроенной системы контент-завода</figcaption>
          </figure>
          <p className={p}>Как устроена сама цепочка производства ролика или поста от идеи до выкладки, я подробно разобрала в гайде <a href="/gaidy/ii-kontent-zavod/" className={a}>что такое ИИ контент-завод</a></p>

          <h2 id="roli" className={h2}>Все 10 ролей контент-завода в работе SMM-агентства</h2>
          <p className={p}>Чтобы не нанимать отдельного человека под каждую задачу клиента, в агентстве подключают до десяти ролей сразу поверх отдельных папок проектов:</p>
          <Table
            head={["Роль", "Что делает в агентстве", "Что проверяет редактор"]}
            rows={[
              ["1. Маркетолог", "Собирает темы из вопросов заказчика, изучает конкурентов в его нише и готовит план на 2 недели", "Соответствие целям запуска и акциям"],
              ["2. Копирайтер", "Пишет посты, рассылки, сценарии писем и адаптации под площадки по паспорту голоса клиента", "Точность фактов и попадание в тон"],
              ["3. Дизайнер", "Собирает карусели, обложки, схемы и визуал в фирменных цветах конкретного бренда", "Читаемость и детали на фото"],
              ["4. Сценарист", "Готовит сценарии коротких роликов и хуки первых трёх секунд под аудиторию клиента", "Похоже ли на живую речь заказчика"],
              ["5. Видеомонтажёр", "Режет длинные эфиры и интервью клиента на короткие клипы, ставит субтитры и перебивки", "Склейки и ошибки в титрах"],
              ["6. Продюсер героя и озвучки", "Делает ролики с постоянным персонажем или одобренным цифровым двойником заказчика", "Мимика, руки, голос, согласие клиента"],
              ["7. SEO-специалист", "Подбирает поисковые запросы и собирает статьи-гайды для блога или сайта клиента", "Факты, ссылки и отсутствие дублей"],
              ["8. Контент-менеджер", "Готовит пакеты к публикации, убирает технические метки и ставит посты в расписание", "Доступы к аккаунтам и финальное «ок»"],
              ["9. Специалист по воронкам", "Настраивает выдачу пользы по кодовому слову в комментариях и цепочки сообщений", "Логика ответа и тон общения"],
              ["10. Аналитик", "Раз в месяц сводит цифры по каждому проекту: что дочитывали, сохраняли и что приводило заявки", "Выводы и план на следующий месяц"],
            ]}
          />

          <h2 className={h2}>Где агентство обязано оставить человека (иначе потеряете клиента)</h2>
          <p className={p}>ИИ-конвейер хорошо тянет производство, но плохо тянет ответственность. В агентской работе есть четыре зоны, которые нельзя отдавать системе без контроля:</p>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-relaxed text-muted-foreground">
            <li><strong className="text-foreground">Смыслы и отстройка от конкурентов.</strong> Система не сидела на планёрке с собственником и не знает, какое направление сейчас приносит клиенту прибыль, а какое закрывается в следующем месяце</li>
            <li><strong className="text-foreground">Чужие персональные данные и NDA.</strong> Переписки клиентов, базы телефонов, договоры и незапущенные акции нельзя кидать в общие чаты. Перед обработкой имена, суммы и телефоны убираются или заменяются метками - как это делать, я разобрала в гайдах <a href="/gaidy/neyroset-dlya-dogovorov/" className={a}>проверка договоров нейросетью</a> и <a href="/gaidy/vnedrenie-ii-v-biznes/" className={a}>внедрение ИИ в бизнес</a></li>
            <li><strong className="text-foreground">Репутационные и правовые темы.</strong> Медицина, финансы, юристы, детские товары: формулировки, обещания результата и противопоказания всегда читает редактор и согласует клиент</li>
            <li><strong className="text-foreground">Доступы к соцсетям.</strong> Клиенты неохотно отдают пароли неизвестным сервисам. Проще и спокойнее сразу проговорить в договоре: какие площадки подключаются, где выкладка идёт по расписанию, а где агентство отдаёт готовый архив под загрузку заказчиком</li>
          </ul>
          <p className={p}>Если клиенту нужен не только контент, но и обработка заявок из комментариев и директа, эту часть лучше вынести в отдельный процесс: про это есть разбор <a href="/telegram-boty-dlya-biznesa/" className={a}>чат-ботов для бизнеса</a></p>

          <h2 className={h2}>Как внедрить систему в агентство без остановки текущих проектов</h2>
          <p className={p}>Самая частая ошибка - объявить в понедельник «теперь всё делаем через ИИ» и перевести сразу все проекты. К среде команда злится на правки, клиенты чувствуют потерю качества, и инструмент забрасывают</p>
          <p className={p}>Рабочий порядок на 4 шага:</p>
          <Table
            head={["Этап", "Что делаете", "Как поймёте, что можно идти дальше"]}
            rows={[
              ["1. Пилот на одном клиенте", "Берёте спокойный проект со стабильными темами (без сложной медицины и горящих запусков)", "Кругов правок не стало больше, а клиент не замечает «робота»"],
              ["2. Шаблон паспорта", "Фиксируете структуру папки клиента: голос, запреты, частые вопросы, примеры лучших постов", "Новый сотрудник по папке понимает, как писать для этого бренда"],
              ["3. Типовые пакеты", "Описываете, что входит в неделю или месяц: посты, карусель, короткие ролики, разбор статистики", "На один и тот же объём команда тратит меньше ручных переписок"],
              ["4. Масштабирование", "Подключаете по 1-2 новых проекта, начиная с тех, где самая большая текучка в текстах и монтаже", "Сохраняется качество и соблюдаются сроки сдачи"],
            ]}
          />
          <p className={p}>Кстати, если ваши клиенты - это бьюти-салоны или селлеры маркетплейсов, готовые примеры задач уже собраны в двух отдельных гайдах: <a href="/gaidy/kogo-zamenyaet-kontent-zavod/" className={a}>10 ролей контент-завода для бьюти</a> и <a href="/gaidy/kontent-zavod-dlya-marketpleysov/" className={a}>карточки для маркетплейсов</a></p>

          <h2 id="shablon" className={h2}>Шаблон: паспорт голоса клиента для агентства</h2>
          <p className={p}>Сохраните эту заготовку как отдельный файл на каждого клиента. Когда человек меняет задачу или приходит новый менеджер, этот паспорт загружается первым - и стиль проекта не разъезжается</p>
          <Code>{`ПАСПОРТ ПРОЕКТА: [название клиента и ниша]
Площадки и формат: [Telegram / VK / Reels / Shorts / сайт]

1. КТО ГОВОРИТ:
[от чьего лица: владелец / команда / вымышленный персонаж]
Обращение к аудитории: [на «вы» / на «ты» / спокойно и по-деловому]

2. ЖИВЫЕ ПРИМЕРЫ (вставить 3-5 текстов или сообщений клиентам):
- Пример 1: [...]
- Пример 2: [...]
- Пример 3: [...]

3. ЧТО НЕЛЬЗЯ ПИСАТЬ И ОБЕЩАТЬ:
- Стоп-слова и штампы: [...]
- Запрещённые темы и шутки: [...]
- Обещания, которые нельзя давать без согласования: [цены / сроки / гарантии / лечение]

4. ЧАСТЫЕ ВОПРОСЫ КЛИЕНТОВ (отсюда берём темы):
1. [...]
2. [...]
3. [...]

5. ЧТО ВСЕГДА ПРОВЕРЯЕТ ЧЕЛОВЕК ДО СДАЧИ:
[факты / цифры / противопоказания / живые фото работ / ссылки]`}</Code>

          <h2 className={h2}>Что почитать рядом</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-muted-foreground">
            <li>Как выбирать первую задачу для автоматизации в команде - <a href="/gaidy/vnedrenie-ii-v-biznes/" className={a}>внедрение ИИ в бизнес</a></li>
            <li>Как делать сценарии под короткие ролики - <a href="/gaidy/scenariy-dlya-multika/" className={a}>сценарий для мультика</a> и <a href="/gaidy/multik-s-pomoshchyu-neyroseti/" className={a}>как сделать мультик с помощью нейросети</a></li>
            <li>Если хотите посмотреть, как система настраивается целиком - <a href="/kontent-zavod/" className={a}>контент-завод под ключ</a></li>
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

          <h2 className={h2}>Когда хотите встроить систему в своё агентство</h2>
          <Cta href={TG_DM} label="Написать мне в Telegram">
            <p className="leading-relaxed">Напишите мне в Telegram, сколько проектов сейчас ведёте и на каком этапе команда теряет больше всего времени (идеи, тексты, карусели, монтаж или согласования). Посмотрю на процесс и подскажу, с какого одного проекта разумнее начать пилот</p>
            <p className="mt-3 text-sm text-muted-foreground">Как я настраиваю систему целиком: <a href="/kontent-zavod/" className={a}>страница контент-завода</a></p>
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
