import { createFileRoute } from "@tanstack/react-router";
import partnerPreview from "/assets/wellness-partner-portfolio.webp";

const PAGE_TITLE = "Сайт партнёра сетевой компании: кейс Vikey AI";
const PAGE_DESC =
  "Кейс сайта с каталогом оздоровительной продукции, анкетой для заявок, аналитикой и технической основой для автообновления.";
const work = [
  "Собран каталог продукции по категориям.",
  "Добавлена анкета для заявок.",
  "Подключена Яндекс Метрика с cookie-плашкой.",
  "Добавлена политика обработки персональных данных.",
  "Подготовлены страница 404 и Яндекс Вебмастер.",
  "Настроен хостинг с автообновлением из GitHub.",
];
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">{title}</h2>
        <div className="mt-7">{children}</div>
      </div>
    </section>
  );
}
export const Route = createFileRoute("/case-sayt-partnera-setevoy-kompanii")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESC },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESC },
      { property: "og:type", content: "article" },
      {
        property: "og:url",
        content:
          "https://chelovek-neiroset.ru/case-sayt-partnera-setevoy-kompanii/",
      },
      {
        property: "og:image",
        content:
          "https://chelovek-neiroset.ru/assets/wellness-partner-portfolio.webp",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://chelovek-neiroset.ru/case-sayt-partnera-setevoy-kompanii/",
      },
    ],
  }),
  component: () => (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
          <a href="/" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-sm font-bold text-primary-foreground">
              V
            </span>
            <span className="font-display text-lg font-semibold">
              Студия Vikey AI
            </span>
          </a>
        </div>
      </header>
      <main>
        <section className="bg-hero">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
            <div className="max-w-4xl">
              <div className="mb-4 text-xs font-medium uppercase tracking-widest text-neon">
                Сайт и каталог
              </div>
              <h1 className="font-display text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
                Сайт партнёра сетевой компании оздоровительной продукции
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
                Собрала информационный сайт с каталогом продукции и анкетой для
                заявок. Проект запущен 01.12.2026 на собственном домене.
              </p>
            </div>
          </div>
        </section>
        <Section title="Превью проекта">
          <img
            src={partnerPreview}
            alt="Каталог продукции на сайте партнёра"
            width={1280}
            height={720}
            className="aspect-video w-full rounded-2xl border border-border object-cover"
          />
        </Section>
        <Section title="Задача">
          <p className="max-w-4xl leading-relaxed text-muted-foreground">
            Нужно было собрать понятную точку входа для знакомства с продукцией
            и отправки заявки: разложить каталог по разделам, добавить
            обязательные служебные страницы и подготовить публикацию сайта.
          </p>
        </Section>
        <Section title="Что сделано">
          <ul className="grid gap-3 md:grid-cols-2">
            {work.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-border bg-card/50 p-4 text-sm text-muted-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
        </Section>
        <Section title="Результат">
          <p className="max-w-4xl leading-relaxed text-muted-foreground">
            Получился запущенный сайт-каталог с анкетой для заявок, аналитикой,
            служебными страницами и настроенным процессом автообновления.
          </p>
        </Section>
      </main>
    </div>
  ),
});
