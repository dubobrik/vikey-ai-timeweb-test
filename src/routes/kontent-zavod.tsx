import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

// Предзапись на контент-завод мультиков, формат VIP индивидуально (решение Виктории 24.12.2026).
// Открыта 24.12.2026: запись через Telegram. Форма LeadForm появится сама, когда в LEADS_URL будет адрес приёма заявок.
// Хранить заявки только в базе на территории РФ (152-ФЗ).
const LEADS_URL: string = "";
const TG_ZAPIS = "https://t.me/Vikey_shel?text=" + encodeURIComponent("Здравствуйте! Хочу записаться на контент-завод. Чем занимаюсь: ");

const PAGE_URL = "https://chelovek-neiroset.ru/kontent-zavod/";
const PAGE_TITLE = "Контент-завод: от идеи до готового мультика в соцсетях | Vikey AI";
const PAGE_DESC =
  "Вы даёте идею, а система пишет сценарий, рисует кадры, делает клипы, монтирует и выкладывает мультик в соцсети. Предзапись на индивидуальную настройку.";
const OG_IMAGE = "https://chelovek-neiroset.ru/assets/business-rescuer-torty.webp";

export const Route = createFileRoute("/kontent-zavod")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESC },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESC },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: FactoryPage,
});

const does: [string, string][] = [
  ["Пишет сценарий", "Из вашей идеи делает историю: герои, реплики, поворот и финал"],
  ["Рисует героев и кадры", "Герои остаются похожими на себя от сцены к сцене"],
  ["Делает клипы", "Оживляет кадры, герои двигаются и говорят"],
  ["Монтирует", "Убирает паузы, ставит субтитры, сводит голос и музыку"],
  ["Готовит подпись", "Пишет текст к ролику и делает обложку"],
  ["Выкладывает", "Публикует ролик в соцсети, которые мы подключим"],
];

const compare: [string, string][] = [
  ["Идеи ищете сами", "Система находит залетевшие ролики в вашей нише"],
  ["Сценарий, кадры и клипы делаете по урокам", "Сценарий, кадры и клипы делает система"],
  ["Каждый ролик монтируете руками", "Монтаж, субтитры и звук тоже на ней"],
  ["Выкладываете в каждую соцсеть отдельно", "Выкладка идёт из одного места"],
];

const steps: [string, string][] = [
  ["Знакомимся", "Вы рассказываете, какие ролики хотите и где их выкладываете"],
  ["Настраиваю", "Ставлю систему на ваш компьютер и готовлю под ваш стиль"],
  ["Подключаем соцсети", "Только те, которые нужны вам. В аккаунты вы входите сами"],
  ["Выпускаем первый ролик", "Проходим весь путь вместе, от идеи до публикации"],
];

const noIdea: [string, string][] = [
  ["Называете тему", "Например: кондитерская, фитнес, ремонт. Или просто «что сейчас смотрят в моей нише»"],
  ["Система находит залетевшие ролики", "Показывает несколько штук, а вы выбираете тот, который нравится"],
  ["Делает вашу историю", "Берёт ход ролика, а героев, место и слова придумывает новые, под ваше дело"],
];

// Три ролика прямо на странице, просьба Виктории 24.12.2026
const videos: { src: string; poster?: string; w: number; h: number; tag: string; title: string; text: string }[] = [
  { src: "reklama-dukhi-specii-bergamot-laym", poster: "rolik-dukhi-oblozhka", w: 720, h: 1280, tag: "Реклама товара", title: "Духи «Специи, бергамот, лайм»", text: "Короткий ролик для карточки товара и соцсетей" },
  { src: "rolik-torty", w: 540, h: 960, tag: "Мультик для бизнеса", title: "«Торты»", text: "Марина начинает печь на заказ и чуть не теряет клиентов" },
  { src: "rolik-obeshchanie", w: 540, h: 960, tag: "Мультик-история", title: "«Обещание»", text: "Двое друзей спасли друг друга на войне и встретились через много лет" },
];

const works: [string, string, string][] = [
  ["«Аптека в метель»", "/assets/cartoon-apteka-v-metel.webp", "https://vk.ru/clip867298362_456239086"],
  ["«Ревнивый помощник»", "/assets/cartoon-revnivyy-pomoshnik.webp", "https://vk.ru/clip867298362_456239084"],
  ["«Куранты»", "/assets/cartoon-kuranty.webp", "https://vk.ru/clip867298362_456239075"],
  ["«Два мандарина»", "/assets/cartoon-dva-mandarina.webp", "https://vk.ru/clip867298362_456239081"],
];

const faqs: [string, string][] = [
  ["Что останется делать мне?", "Дать идею или выбрать одну из предложенных, а потом посмотреть, что получилось, и сказать «да» или «поправь». Остальное делает система."],
  ["Это только для мультиков?", "Нет. Я сама делаю в основном мультики, поэтому показываю их. Под вас можно настроить и другой формат, обсудим это при знакомстве."],
  ["Я не разбираюсь в технике. Справлюсь?", "Да. Настройку делаю я, а с системой вы общаетесь обычными словами, как в переписке. Может, получится не с первого раза, но я буду рядом и доведём до результата."],
  ["Сколько это стоит?", "Цену назову лично, когда пойму вашу задачу. Предзапись бесплатная и ни к чему не обязывает."],
  ["Будут ли другие расходы?", "Да, нейросети для клипов и работы системы оплачиваются отдельно. Все расходы покажу до начала, чтобы не было сюрпризов."],
  ["Нужен ли компьютер?", "Да, система работает на компьютере. Готовые ролики можно смотреть и с телефона."],
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        <h2 className="max-w-4xl text-2xl font-bold sm:text-3xl md:text-4xl">{title}</h2>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

function LeadForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [agree, setAgree] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "demo" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agree || !name.trim() || !contact.trim() || state === "sending") return;
    if (!LEADS_URL) {
      setState("demo");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(LEADS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), contact: contact.trim(), agree: true, page: "kontent-zavod" }),
      });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  };

  if (state === "sent" || state === "demo") {
    return (
      <div role="status" className="rounded-2xl border border-border bg-card p-6">
        <p className="text-xl font-semibold">{state === "sent" ? "Записала вас" : "Форма работает"}</p>
        <p className="mt-2 text-muted-foreground">
          {state === "sent"
            ? "Напишу вам сама, расскажу подробнее и отвечу на вопросы."
            : "Это пробная страница: заявка никуда не отправлена и нигде не сохранена."}
        </p>
      </div>
    );
  }

  const input =
    "ym-disable-keys ym-hide-content mt-2 min-h-12 w-full rounded-lg border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";
  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
      <label className="block text-sm font-semibold">
        Как вас зовут
        <input className={input} name="name" autoComplete="name" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label className="block text-sm font-semibold">
        Куда вам написать
        <input className={input} name="contact" required maxLength={120} placeholder="Telegram или телефон" value={contact} onChange={(e) => setContact(e.target.value)} />
      </label>
      <label className="flex items-start gap-3 py-1 text-sm text-muted-foreground">
        <input type="checkbox" name="agree" required checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--primary)]" />
        <span>
          Даю согласие на обработку имени и контакта, чтобы со мной связались по предзаписи.{" "}
          <a href="/privacy/" target="_blank" rel="noopener" className="text-neon underline">Политика обработки данных</a>
        </span>
      </label>
      <button type="submit" disabled={state === "sending"} className="min-h-12 w-full rounded-lg bg-gradient-primary px-5 py-3 font-semibold text-primary-foreground disabled:opacity-60">
        {state === "sending" ? "Отправляю..." : "Записаться"}
      </button>
      {state === "error" && (
        <p role="alert" className="text-sm">
          Не отправилось. Напишите мне в <a href="https://t.me/Vikey_shel" className="text-neon underline">Telegram</a>, я запишу вас сама.
        </p>
      )}
      <p className="text-sm text-muted-foreground">Предзапись бесплатная. Цену назову лично, когда пойму вашу задачу.</p>
    </form>
  );
}

function TelegramSignup() {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <p className="leading-relaxed">Нажмите кнопку, откроется переписка со мной. Начало сообщения уже написано, допишите, чем занимаетесь, и отправьте.</p>
      <a href={TG_ZAPIS} target="_blank" rel="noopener noreferrer" className="mt-5 flex min-h-12 w-full items-center justify-center rounded-lg bg-gradient-primary px-5 py-3 font-semibold text-primary-foreground">
        Записаться в Telegram
      </a>
      <p className="mt-4 text-sm text-muted-foreground">Предзапись бесплатная. Цену назову лично, когда пойму вашу задачу.</p>
    </div>
  );
}

function FactoryPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="/" className="text-base font-bold sm:text-lg">Студия Vikey AI</a>
          <a href="#zapis" className="min-h-11 rounded-lg border border-border px-4 py-3 text-xs font-semibold sm:text-sm">Записаться</a>
        </div>
      </header>
      <main>
        <section className="bg-hero">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 md:grid-cols-[1.3fr_0.7fr] md:py-16">
            <div className="min-w-0">
              <p className="mb-3 text-sm font-semibold text-neon">Контент-завод мультиков</p>
              <h1 className="font-display text-3xl font-bold leading-tight sm:text-5xl md:text-6xl">Вы даёте идею, а система делает готовый мультик</h1>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground sm:text-lg">
                Пишет сценарий, рисует кадры, оживляет, монтирует и выкладывает в соцсети. А когда идей нет, сама находит залетевшие ролики в вашей нише. Настраиваю её под вас лично.
              </p>
              <a href="#zapis" className="mt-6 inline-flex min-h-12 items-center rounded-lg bg-gradient-primary px-7 py-3 font-semibold text-primary-foreground">Записаться</a>
            </div>
            <div className="mx-auto w-full max-w-[220px] overflow-hidden rounded-2xl border border-border bg-black shadow-card md:max-w-[300px]">
              <video src="/assets/kontent-zavod-pervyy-ekran.mp4" poster="/assets/kontent-zavod-pervyy-ekran.webp" autoPlay muted loop playsInline preload="metadata" width={540} height={960} className="block h-auto w-full" aria-label="Отрывки из мультиков «Торты» и «Аптека в метель»" />
            </div>
          </div>
        </section>

        <Section title="Посмотрите, какие ролики получаются">
          <ul className="grid gap-8 sm:grid-cols-3 sm:gap-5">
            {videos.map((v) => (
              <li key={v.src} className="mx-auto w-full max-w-[320px]">
                <div className="overflow-hidden rounded-2xl border border-border bg-black shadow-card">
                  <video src={`/assets/${v.src}.mp4`} poster={`/assets/${v.poster ?? v.src}.webp`} controls playsInline preload="none" width={v.w} height={v.h} className="block aspect-[9/16] h-auto w-full" aria-label={`${v.tag}: ${v.title}`} />
                </div>
                <p className="mt-4 text-sm font-semibold text-neon">{v.tag}</p>
                <h3 className="mt-1 text-lg font-semibold">{v.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{v.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Что система делает за вас">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {does.map(([t, d]) => (
              <li key={t} className="rounded-2xl border border-border bg-card p-5">
                <div className="font-semibold">{t}</div>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Когда идей нет">
          <ol className="grid gap-4 md:grid-cols-3">
            {noIdea.map(([t, d], i) => (
              <li key={t} className="rounded-2xl border border-border bg-card p-5">
                <div className="font-display text-2xl font-bold text-gradient">{i + 1}</div>
                <div className="mt-2 font-semibold">{t}</div>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Чем это отличается от курса">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-border p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-muted-foreground">На курсе всё делаете руками</h3>
              <ul className="mt-4 space-y-3 text-muted-foreground">{compare.map(([a]) => <li key={a}>{a}</li>)}</ul>
            </div>
            <div className="rounded-2xl border border-primary bg-card p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-neon">Здесь после настройки работает система</h3>
              <ul className="mt-4 space-y-3">{compare.map(([, b]) => <li key={b}>{b}</li>)}</ul>
            </div>
          </div>
        </Section>

        <Section title="Как всё пройдёт">
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="rounded-2xl border border-border bg-card p-5">
                <div className="font-display text-2xl font-bold text-gradient">{i + 1}</div>
                <div className="mt-2 font-semibold">{t}</div>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Ещё мои мультики">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {works.map(([t, img, href]) => (
              <a key={t} href={href} target="_blank" rel="noopener noreferrer" className="overflow-hidden rounded-2xl border border-border bg-card">
                <img src={img} alt={`Кадр из мультика ${t}`} loading="lazy" width={640} height={360} className="aspect-video w-full object-cover" />
                <span className="block p-3 text-sm font-semibold sm:p-4">{t} <span className="block font-normal text-neon">Смотреть в ВК</span></span>
              </a>
            ))}
          </div>
        </Section>

        <section id="zapis" className="scroll-mt-4 border-t border-border bg-hero">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-16">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">Предзапись</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Работаю с каждым индивидуально, поэтому беру людей по очереди. {LEADS_URL ? "Оставьте имя и контакт, я напишу вам сама." : "Напишите мне, и я расскажу, как всё устроено и когда подойдёт ваша очередь."}
              </p>
            </div>
            {LEADS_URL ? <LeadForm /> : <TelegramSignup />}
          </div>
        </section>

        <Section title="Частые вопросы">
          <div className="max-w-4xl space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="rounded-xl border border-border bg-card/60 p-5">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </Section>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-4 py-8 text-sm text-muted-foreground sm:px-6">
          <a href="/">На главную Vikey AI</a>
          <a href="/gaidy/ii-kontent-zavod/">Что такое ИИ контент-завод</a>
          <a href="/privacy/">Политика обработки данных</a>
        </div>
      </footer>
    </div>
  );
}
