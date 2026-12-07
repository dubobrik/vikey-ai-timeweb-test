import { createFileRoute } from "@tanstack/react-router";
import permanentPreview from "/assets/permanent-makeup-portfolio.webp";

const PAGE_TITLE = "Сайт для мастера перманентного макияжа: кейс Vikey AI";
const PAGE_DESC =
  "Кейс сайта для мастера перманентного макияжа и камуфляжа: услуги, мини-тату, работы и понятный путь к записи.";
const work = [
  "Собрана структура сайта-воронки для мастера перманентного макияжа и камуфляжа.",
  "Оформлены страницы услуг: перманентный макияж, камуфляж и мини-тату.",
  "Добавлены блоки «Мои работы», цены, противопоказания и ответы на вопросы.",
  "Подготовлены SEO-тексты и отдельные смысловые страницы под услуги.",
  "Сделана адаптивная версия для телефона и понятный переход к записи.",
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
export const Route = createFileRoute("/case-sayt-permanentnogo-makiyazha")({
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
          "https://chelovek-neiroset.ru/case-sayt-permanentnogo-makiyazha/",
      },
      {
        property: "og:image",
        content:
          "https://chelovek-neiroset.ru/assets/permanent-makeup-portfolio.webp",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://chelovek-neiroset.ru/case-sayt-permanentnogo-makiyazha/",
      },
    ],
  }),
  component: () => (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="/" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-sm font-bold text-primary-foreground">
              V
            </span>
            <span className="font-display text-lg font-semibold">
              Студия Vikey AI
            </span>
          </a>
          <a
            href="https://dubobrik-cpu.github.io/atamanova-pm/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Посмотреть сайт
          </a>
        </div>
      </header>
      <main>
        <section className="bg-hero">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
            <div className="max-w-4xl">
              <div className="mb-4 text-xs font-medium uppercase tracking-widest text-neon">
                Сайт для мастера услуг
              </div>
              <h1 className="font-display text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
                Сайт мастера перманентного макияжа
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
                Собрала сайт-воронку для Надежды Атамановой, мастера
                перманентного макияжа и камуфляжа. Структура помогает
                разобраться в услугах, посмотреть работы и перейти к записи.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://dubobrik-cpu.github.io/atamanova-pm/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                >
                  Посмотреть живой сайт
                </a>
                <a
                  href="#task"
                  className="rounded-lg border border-border bg-card/50 px-5 py-3 text-sm font-semibold"
                >
                  О проекте
                </a>
              </div>
            </div>
          </div>
        </section>
        <Section title="Превью проекта">
          <img
            src={permanentPreview}
            alt="Первый экран сайта мастера перманентного макияжа"
            width={1280}
            height={720}
            className="aspect-video w-full rounded-2xl border border-border object-cover"
          />
        </Section>
        <Section title="Задача">
          <p
            id="task"
            className="max-w-4xl leading-relaxed text-muted-foreground"
          >
            Нужно было представить услуги мастера в понятной последовательности:
            сначала объяснить специализацию, затем показать направления работы и
            реальные материалы, после этого привести посетителя к записи. В
            проект вошли услуги перманентного макияжа, камуфляжа и мини-тату.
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
            Получился самостоятельный сайт мастера с понятной навигацией по
            услугам, разделами с работами и мини-тату, SEO-подачей и прямым
            переходом к записи.
          </p>
        </Section>
        <Section title="Связанные услуги">
          <p className="max-w-4xl leading-relaxed text-muted-foreground">
            Подобную структуру можно адаптировать для частного специалиста,
            локальной студии или другой услуги, где важно показать подход,
            работы, условия и следующий шаг для клиента.
          </p>
          <a
            href="/#calc"
            className="mt-6 inline-flex rounded-lg bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
          >
            Обсудить задачу
          </a>
        </Section>
      </main>
    </div>
  ),
});
