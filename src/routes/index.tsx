import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, lazy, Suspense, Component, type ReactNode } from "react";
import { Copy, Check } from "lucide-react";
import heroAsset from "@/assets/vikey-hero.jpg";
import aiVideoPhotoCaseImage from "@/assets/ai-video-result-01-poster.webp";
import aboutAsset from "@/assets/vikey-about.png";
import destinyBotAsset from "@/assets/destiny-bot-preview.png";
import alleyAsset from "@/assets/alley-before-after.jpg";
import savanaSitePreview from "@/assets/savana-site-preview-2026.webp";
import stoneMasterPreview from "@/assets/stone-master-preview.jpg";
import cardCoverAsset from "@/assets/vikey-card-cover.jpg";
import avatarVideoAsset from "@/assets/digital-avatar.mp4";
import avatarPosterAsset from "@/assets/digital-avatar-poster.jpg";
import tarhankutPreviewAsset from "@/assets/tarhankut-preview.jpg";
import b2bHorecaCardAsset from "@/assets/b2b-horeca-card.webp";
import b2bHorecaModalAsset from "@/assets/b2b-horeca-modal.webp";
import Certificates from "@/components/Certificates";

const AiConsultantWidget = lazy(() => import("@/components/AiConsultantWidget"));

class WidgetBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { /* keep site alive */ }
  render() { return this.state.failed ? null : this.props.children; }
}

const SITE_URL = "https://chelovek-neiroset.ru/";
const OG_IMAGE = SITE_URL + "vikey-og.jpg";
const SITE_TITLE = "Vikey AI — нейросети для бизнеса и контента";
const SITE_DESC = "Помогаю внедрять AI-инструменты в сайты, визуал, чат-боты, упаковку проектов и автоматизацию рабочих процессов.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESC },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESC },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
  }),
  component: Home,
});

const nav = [
  { href: "#about", label: "Обо мне" },
  { href: "#help", label: "Помощь" },
  { href: "#services", label: "Услуги" },
  { href: "#portfolio", label: "Портфолио" },
  { href: "#multiki", label: "Мультики" },
  { href: "#process", label: "Работа" },
  { href: "#vibe", label: "Vibe Coding" },
  { href: "#calc", label: "Калькулятор" },
  { href: "/gaidy/", label: "Гайды" },
  { href: "#contact", label: "Контакты" },
];

const services: { title: string; desc: string; icon: string; href?: string }[] = [
  { title: "Telegram-боты для бизнеса", desc: "Боты для заявок, записи, оплат, уведомлений и рабочих сценариев. AI можно подключить, если он действительно нужен.", icon: "◆", href: "/telegram-boty-dlya-biznesa/" },
  { title: "Сайты для бизнеса", desc: "Сайты и лендинги под задачу бизнеса: структура, мобильная адаптация, визуальная упаковка и SEO-подготовка.", icon: "▲", href: "/sayty-dlya-biznesa/" },
  { title: "AI-креативы и визуальный контент", desc: "AI-изображения для рекламы, сайтов, соцсетей, презентаций и проектов — под конкретную задачу и визуальный стиль.", icon: "✳", href: "/ai-kreativy-dlya-biznesa/" },
  { title: "AI-видео и цифровые аватары", desc: "Создаю AI-видео, визуальные сцены и цифровых аватаров для рекламы, соцсетей, презентаций и контента.", icon: "●", href: "/ai-video-dlya-biznesa/" },
  { title: "ИИ-ассистенты для бизнеса", desc: "ИИ-помощники и консультанты для сайта и рабочих задач: база знаний, ответы клиентам и сценарии под ваш бизнес.", icon: "✦", href: "/ii-assistent-dlya-biznesa/" },
  { title: "Автоматизация бизнеса с AI", desc: "Связываю сервисы и убираю повторяющиеся ручные действия: заявки, CRM, данные, уведомления и AI-сценарии.", icon: "◈", href: "/avtomatizaciya-biznesa-ai/" },
  { title: "Упаковка проекта или услуги", desc: "Помогаю выстроить смысл, позиционирование, структуру предложения и материалы для понятной презентации проекта.", icon: "❖", href: "/upakovka-proekta/" },
];

const help = [
  "Разобраться, какие AI-инструменты реально нужны",
  "Упаковать идею, услугу или проект",
  "Создать визуальный контент",
  "Собрать сайт или лендинг",
  "Автоматизировать повторяющиеся задачи",
  "Внедрить AI-помощника или чат-бота",
  "Другое",
];

const portfolio = [
  {
    title: "AI-видео из исходных фотографий",
    tag: "AI-видео / Исходник → результат",
    desc: "Два реальных исходных изображения превращены в короткие AI-ролики. Кейс показывает формат «исходник → результат».",
    image: aiVideoPhotoCaseImage,
    caseHref: "/case-ai-video-iz-foto/",
  },
  {
    title: "Мистический сайт для таролога и личных консультаций",
    caseHref: "/case-sayt-lichnogo-brenda/",
    tag: "Сайт / Личный бренд / Мистический проект",
    desc: "Атмосферный сайт в мягком мистическом стиле: про интуицию, внутренние ответы и бережную работу с личными запросами. Проект помогает показать эксперта, раскрыть услуги и создать доверительное первое касание с посетителем.",
    image: savanaSitePreview,
    bullets: [
      "разработана структура сайта",
      "подобран мягкий мистический визуальный стиль",
      "оформлены блоки об эксперте и услугах",
      "создана понятная навигация",
      "добавлены контакты и призыв к первому обращению",
      "сайт адаптирован под мобильную версию",
    ],
    result: "получился спокойный, женственный и атмосферный сайт, который передаёт характер специалиста, создаёт доверие и помогает посетителю сделать первый шаг к консультации.",
    viewHref: "https://www.savanadivik.ru/",
    viewLabel: "Посмотреть сайт",
  },
  {
    title: "Сайт для гостевых домиков в Оленевке",
    tag: "Сайт / Туризм / Гостевые домики / AI-упаковка",
    desc: "Сайт для гостевых домиков в Оленевке на Тарханкуте: презентация места, атмосферы отдыха, маршрутов, преимуществ локации и удобного перехода к бронированию.",
    image: tarhankutPreviewAsset,
    bullets: [
      "разработана структура сайта для туристического объекта",
      "оформлен первый экран с акцентом на отдых в Оленевке и Тарханкуте",
      "собраны смысловые блоки о домиках, локации и преимуществах",
      "добавлен маршрут по ключевым местам Тарханкута",
      "оформлены блоки с достопримечательностями и атмосферой отдыха",
      "добавлены контакты и переход к бронированию",
      "сайт адаптирован под мобильную версию",
      "изображения и визуальная подача подобраны под морскую и туристическую тематику",
    ],
    full: "Кейс по созданию сайта для гостевых домиков в Оленевке. Задача проекта — не просто показать жильё, а упаковать место как полноценный отдых на Тарханкуте: море, пляжи, природные маршруты, атмосферу Крыма, достопримечательности и гостеприимство владельца. Сайт помогает посетителю быстро понять, где он будет жить, что рядом посмотреть, как добраться и как связаться для бронирования.",
    result: "Получился сайт-витрина для гостевых домиков, который продаёт не только проживание, но и впечатление от места: море, природу, маршруты, атмосферу Тарханкута и понятный путь к бронированию.",
    caseHref: "/case-sayt-gostevye-domiki/",
    viewHref: "https://tarhankut.space/",
    viewLabel: "Живой сайт",
  },
  {
    title: "Сайт для гостевого комплекса «Парма Хутор»",
    tag: "Сайт / Туризм / Гостевой бизнес / Визуальная упаковка",
    desc: "Сайт для гостевого комплекса в Оленевке. Задача — красиво представить место, домики и атмосферу отдыха, показать преимущества локации и сделать понятный путь от первого знакомства с объектом до обращения и выбора свободных дат.",
    image: "/assets/parma-khutor-portfolio.webp",
    bullets: [
      "разработана структура сайта под туристический бизнес",
      "оформлен атмосферный первый экран с акцентом на место и отдых",
      "представлены домики, территория и зоны отдыха",
      "обработано и подготовлено более 100 фотографий для сайта",
      "фотографии систематизированы и распределены по домикам и смысловым разделам",
      "добавлены возможности активного отдыха и интересные места Тарханкута",
      "выстроена понятная навигация от знакомства с объектом к выбору домика",
      "добавлены контакты и переход к уточнению свободных дат",
      "сайт адаптирован под мобильные устройства",
      "визуальная подача собрана так, чтобы показать не просто проживание, а атмосферу и впечатление от места",
    ],
    full: "Кейс по созданию сайта для гостевого комплекса «Парма Хутор» в Оленевке. В проекте была собрана структура под гостевой бизнес, подготовлена визуальная подача объекта, систематизирован большой объём фотоматериалов, оформлены домики, территория, отдых и возможности локации. Задача сайта — помочь потенциальному гостю быстро почувствовать атмосферу места, увидеть варианты размещения и перейти к уточнению свободных дат.",
    result: "Получился современный визуальный сайт для гостевого бизнеса, который помогает владельцу представить объект не просто набором фотографий, а как полноценное место для отдыха — с атмосферой, вариантами размещения, преимуществами локации и понятным следующим шагом для потенциального гостя.",
    viewHref: "https://dubobrik-parma-khutor-timeweb-32e1.twc1.net/",
    viewLabel: "Посмотреть сайт",
  },
  {
    title: "B2B-упаковка услуги психологической поддержки для HoReCa",
    tag: "B2B-стратегия / HoReCa / AI-аналитика / Упаковка услуги",
    desc: "Комплексная упаковка B2B-услуги психолога с опытом более 20 лет для рынка HoReCa: продуктовая логика, исследование проблем сотрудников, сегментация ЛПР, презентационные материалы, карта продаж и база контактов для первичного выхода.",
    image: b2bHorecaCardAsset,
    cardImage: b2bHorecaCardAsset,
    modalImage: b2bHorecaModalAsset,
    cardWidth: 1100,
    cardHeight: 620,
    focus: "center",
    bullets: [
      "собран и структурирован мастер-контекст проекта",
      "разработана продуктовая логика B2B-услуги",
      "выделены основные ЛПР: собственник, управляющий, HR, операционный директор",
      "подготовлена карта болей, триггеров, аргументов и офферов для каждого ЛПР",
      "проведена исследовательская работа по проблемам сотрудников HoReCa",
      "сформирована доказательная база по пяти группам проблем",
      "подготовлены презентационные материалы под разные аудитории",
      "разработана логика первого контакта, сообщений и follow-up",
      "собрана база потенциальных компаний и контактов для первичного выхода",
      "подготовлена структура для дальнейших продаж и тестирования пилотного формата",
      "зафиксированы ограничения формулировок: без обещаний гарантированного психологического результата, без неподтверждённого ROI и без переноса зарубежной статистики как факта для РФ",
    ],
    full: "Кейс по разработке стратегии вывода на рынок B2B-услуги психологической поддержки сотрудников HoReCa. Задача проекта — упаковать экспертность психолога с опытом более 20 лет в понятный продукт для собственников, управляющих, HR и операционных руководителей. В работе были определены границы услуги, ценность для разных ЛПР, язык коммуникации, доказательная база, презентационные материалы и логика первого контакта. Отдельно была подготовлена база потенциальных компаний и контактов для первичного выхода на рынок.",
    result: "Проект получил понятную B2B-упаковку: от экспертной услуги психолога до набора материалов для выхода на рынок HoReCa, первичных контактов с ЛПР, переговоров и тестирования пилотного формата.",
    caseHref: "/case-b2b-horeca/",
  },


  
  {
    title: "Сайт мастера по камню",
    caseHref: "/case-sayt-chastnogo-specialista/",
    tag: "Сайт / Портфолио мастера / Авторские изделия",
    desc: "Сайт для мастера по камню и авторских изделий. Атмосферный проект о природной фактуре, ручной работе, форме и силе материала.",
    image: stoneMasterPreview,
    bullets: [
      "разработана структура сайта",
      "подобран атмосферный визуальный стиль",
      "оформлены разделы с работами мастера",
      "усилена подача авторских изделий",
      "добавлены контактные точки для обращения",
      "сайт адаптирован под мобильную версию",
    ],
    result: "получился визуально сильный сайт-портфолио, который передаёт характер мастера, показывает ценность ручной работы и помогает представить изделия как авторские объекты.",
    viewHref: "https://dubobrik-ruslan-stone-water-art-16db.twc1.net/",
    viewLabel: "Посмотреть сайт",
  },
  {
    title: "AI Telegram-бот с базой знаний",
    tag: "Telegram / AI / База знаний / Автоматизация",
    desc: "Полный цикл разработки Telegram-бота: база знаний, пользовательские сценарии, AI, изображения, платежи, сервер и передача готового решения заказчику.",
    caseHref: "/case-ai-telegram-bot/",
  },
  {
    title: "AI / Telegram-бот @destiny_voice_bot",
    tag: "AI Bot",
    desc: "Бот для автоматизации первичного общения с пользователями в нише персональных консультаций. Продумана логика диалога, сценарий первого контакта, варианты запросов и структура ответов. Помогает быстрее принимать обращения, снижает ручную нагрузку и создаёт понятный первый шаг взаимодействия.",
    href: "https://t.me/destiny_voice_bot",
    image: destinyBotAsset,
  },
  {
    title: "AI / Благоустройство городской среды",
    tag: "Case",
    subtitle: "Аллея на ул. Кривопустенко, г. Новочеркасск",
    desc: "Кейс по оформлению инициативы жителей в понятный проект благоустройства с визуализациями, предварительной сметой и материалами для обсуждения.",
    image: alleyAsset,
    bullets: [
      "подготовлена структура проекта",
      "собрана предварительная смета",
      "оформлены предложения по контейнерной площадке, лавочкам, урнам, камерам и табличкам",
      "созданы визуализации «до / после»",
      "подготовлены материалы для презентации инициативы",
    ],
    result: "Первый этап благоустройства уже начался — высажено 150 кустов сирени.",
    newsHref:
      "https://nduma.ru/news/german-zaporozhchenko-prinyal-uchastie-v-masshtabnom-ozelenenii-ulitsy-krivopustenko/",
  },
  {
    title: "Логотип и визитка для личного AI-бренда",
    tag: "Айдентика / Логотип / Визитка",
    desc: "Логотип и визитка для личного AI-бренда Vikey AI: монограмма V, мраморная эстетика, лавандовые оттенки, золотые акценты и QR-код для быстрого перехода на сайт.",
    image: cardCoverAsset,
    contain: true,
    full: "Разработка визуальной айдентики для Vikey AI: логотип, фирменная подача и визитка с QR-кодом для быстрого перехода на сайт. Задача проекта — создать аккуратный, запоминающийся и женственный образ AI-бренда, где технологичность сочетается с мягкостью, доверием и экспертностью. В основе визуала — монограмма V, светлый мраморный фон, лавандовые оттенки, золотые акценты и ощущение лёгкой цифровой искры.",
    bullets: [
      "разработана идея логотипа с монограммой V",
      "подобрана светлая мраморная эстетика",
      "использованы лавандовые и золотые акценты",
      "оформлена лицевая и оборотная сторона визитки",
      "добавлен QR-код для перехода на сайт",
      "вынесены основные каналы связи: Instagram, Telegram, MAX",
      "создана визуальная подача для личного AI-бренда",
    ],
    result: "получилась лёгкая, премиальная и запоминающаяся визитка, которая соединяет личный бренд, AI-направление и понятный путь к контакту через QR-код.",
  },
  {
    title: "Создание цифрового аватара",
    caseHref: "/case-cifrovoy-avatar/",
    tag: "AI-видео / Цифровой аватар / Личный бренд",
    desc: "AI-видео с цифровым аватаром для личного бренда: визуальный образ, голос, подача и короткий ролик, который помогает эксперту представить себя современно, живо и технологично.",
    image: avatarPosterAsset,
    focus: "50% 22%",
    video: avatarVideoAsset,
    full: "Кейс по созданию цифрового аватара для личного бренда Vikey AI. Задача проекта — показать, как AI-инструменты помогают создать современный видеовизуал: образ эксперта, короткое приветствие, динамичную подачу и ощущение присутствия без полноценной видеосъёмки. Такой формат можно использовать для сайта, соцсетей, презентации услуг, приветственного ролика, обучающих материалов или первого касания с клиентом.",
    bullets: [
      "создана идея цифрового образа",
      "подготовлен визуальный стиль аватара",
      "собран короткий видеоролик",
      "адаптирована подача под личный AI-бренд",
      "подготовлен формат для использования на сайте и в соцсетях",
    ],
    result: "получился короткий AI-видеоформат, который усиливает личный бренд, делает подачу более живой и показывает возможности цифрового аватара для экспертов и бизнеса.",
  },
  {
    title: "Рилс «Бот, ассистент или агент» с цифровым двойником",
    tag: "AI-видео / Цифровой двойник / Объясняющий ролик",
    desc: "Собрала рилс, который ведёт мой цифровой двойник: он объясняет разницу между ботом, ассистентом и агентом. В ролике показаны задачи, для которых подходит каждый формат.",
    image: "/assets/digital-double.webp",
    bullets: [
      "создан образ цифрового двойника по фотографии",
      "подготовлены голос и движение нейросетью",
      "собран объясняющий ролик про бота, ассистента и агента",
      "показаны примеры задач для разных форматов помощников",
    ],
    result: "получился короткий объясняющий рилс с цифровым двойником, который помогает быстро понять различия между ботом, ассистентом и агентом.",
    viewHref: "https://vk.ru/clip867298362_456239063",
    viewLabel: "Смотреть ролик",
  },
  {
    title: "Сайт мастера перманентного макияжа",
    tag: "Сайт / Перманентный макияж / SEO",
    desc: "Сайт-воронка для мастера перманентного макияжа и камуфляжа. Собрала первый экран, услуги, SEO-структуру и путь к записи.",
    image: "/assets/permanent-makeup-portfolio.webp",
    bullets: ["собрана структура сайта-воронки", "оформлены услуги мастера", "подготовлена SEO-подача", "добавлен понятный путь к записи", "сайт адаптирован под телефон"],
    result: "получился понятный сайт мастера с акцентом на услуги и обращение.",
    caseHref: "/case-sayt-permanentnogo-makiyazha/",
    viewHref: "https://dubobrik-cpu.github.io/atamanova-pm/",
    viewLabel: "Посмотреть сайт",
  },
  {
    title: "Сайт партнёра сетевой компании оздоровительной продукции",
    tag: "Сайт / Каталог / Заявки",
    desc: "Сайт партнёра с каталогом продукции и анкетой для заявок. Проект запущен 01.12.2026 на собственном домене.",
    image: "/assets/wellness-partner-portfolio.webp",
    bullets: ["собран каталог продукции", "добавлена анкета для заявок", "подключена Яндекс Метрика с cookie-плашкой", "добавлена политика обработки персональных данных", "подготовлены страница 404 и Яндекс Вебмастер", "настроен хостинг с автообновлением из GitHub"],
    result: "сайт запущен и собран как рабочая точка для каталога и заявок.",
    caseHref: "/case-sayt-partnera-setevoy-kompanii/",
  },
  {
    title: "Сайт диджея с архивом выпусков шоу",
    tag: "Сайт / Музыка / Архив выпусков",
    desc: "Сайт с архивом 37 выпусков и плеером. Новые выпуски добавляются одной строкой.",
    image: "/assets/dj-show-portfolio.webp",
    bullets: ["собрана главная страница проекта", "добавлен архив из 37 выпусков", "подключён плеер", "упрощено добавление новых выпусков одной строкой"],
    result: "получился сайт-архив, который удобно пополнять новыми выпусками.",
  },
  {
    title: "ИИ-ассистент руководителя проектов",
    tag: "AI-ассистент / Почта / Проекты",
    desc: "Рабочий ассистент для руководителя проектов в промышленной компании. Работает у заказчика ежедневно с 23.11.2026.",
    bullets: ["собрано окно ассистента на рабочем столе", "добавлен разбор входящей почты и вложений", "собирается сводка и вехи проекта из писем и графика", "подключена Google-таблица вопросов", "добавлен поиск по договорам в папках проектов"],
    result: "рабочий помощник закрывает ежедневные задачи по почте, проектам и документам.",
  },
  {
    title: "Демо ИИ-ассистента руководителя продаж",
    tag: "AI-ассистент / Продажи / Демо",
    desc: "Демо на вымышленных данных для руководителя продаж мебельной компании.",
    image: "/assets/mebel-assistant-demo.webp",
    bullets: ["собран сценарий рабочего окна", "показан разбор задач руководителя продаж", "оформлены демонстрационные экраны", "цифры в интерфейсе отмечены как данные демо"],
    result: "демо показывает логику будущего помощника без выдачи тестовых цифр за реальные результаты.",
  },
  {
    title: "Карточка студии маникюра на Яндекс Картах",
    tag: "Яндекс Карты / Маникюр / Локальное SEO",
    desc: "Оформила карточку организации для новой студии маникюра, которая открылась 01.12.2026.",
    bullets: ["подготовлены 43 описания услуг с поисковыми фразами из Вордстата", "добавлен прайс", "подобраны и загружены фотографии", "подана точка на карте", "подготовлена публикация об открытии"],
    result: "карточка собрана как локальная точка присутствия студии в Яндекс Картах.",
  },
];

const cartoons: PortfolioItem[] = [
  {
    title: "«Спасатель бизнеса», серия «Торты»",
    tag: "AI-мультфильм / Кондитерский бизнес / Серия",
    desc: "Марина начинает печь торты на заказ, но быстро оказывается привязана к телефону: пока она работает, теряет клиентов, а ответы приходится писать ночью. Я собрала историю о том, как ИИ-помощник отвечает клиентам, показывает витрину тортов в 3D, собирает заказ и оформляет доставку.",
    image: "/assets/business-rescuer-torty.webp",
    bullets: [
      "собрала историю Марины и её первых заказов на торты",
      "показала, как рост заказов привязывает героиню к телефону",
      "показала работу ИИ-помощника с витриной тортов, заказом и доставкой",
    ],
    result: "получился мультфильм о том, как ИИ-помощник помогает Марине отвечать клиентам и не отвлекаться от приготовления тортов.",
    viewHref: "https://vk.ru/clip867298362_456239072",
    viewLabel: "Смотреть ролик",
  },
  {
    title: "«Спасатель бизнеса», серия «Варежки»",
    tag: "AI-мультфильм / Магазин / Серия",
    desc: "Герой развивает магазин тёплых варежек и сталкивается с задачами малого бизнеса. Собрала серию о том, как AI-помощник помогает разбирать рутину и поддерживать работу магазина.",
    image: "/assets/business-rescuer-varezhki.webp",
    bullets: [
      "собрала сюжет про магазин варежек и его рабочие задачи",
      "подготовила кадры, озвучку и короткий мультфильм",
      "показала, как AI-помощник помогает бизнесу с рутиной",
    ],
    result: "получилась отдельная серия о задачах небольшого магазина и помощи AI-помощника.",
    viewHref: "https://vk.ru/clip867298362_456239071",
    viewLabel: "Смотреть ролик",
  },
  {
    title: "«Спасатель бизнеса», серия «Клиника»",
    tag: "AI-мультфильм / Клиника / Серия",
    desc: "В клинике врачу и сотрудникам нужно справляться с потоком задач и посетителей. Собрала серию о том, как AI-помощник помогает организовать повторяющиеся процессы и высвободить время команды.",
    image: "/assets/business-rescuer-klinika.webp",
    bullets: [
      "собрала сюжет про клинику и рабочие задачи команды",
      "подготовила кадры, озвучку и короткий мультфильм",
      "показала роль AI-помощника в повторяющихся процессах",
    ],
    result: "получилась отдельная серия о работе клиники и понятном применении AI-помощника.",
    viewHref: "https://vk.ru/clip867298362_456239070",
    viewLabel: "Смотреть ролик",
  },
  {
    title: "«Спасатель бизнеса», серия 1 «Отпуск»",
    tag: "AI-мультфильм / Бизнес / Серия",
    desc: "Владелица автосервиса уезжает в отпуск и оставляет рабочие задачи на помощника. Собрала серию о том, как AI-помощник снимает рутину и помогает бизнесу продолжать работу.",
    image: "/assets/business-rescuer-otpusk.webp",
    bullets: [
      "собрала сюжет про бизнес автосервиса и отпуск владелицы",
      "подготовила кадры, озвучку и короткий мультфильм",
      "показала, как AI-помощник снимает ежедневную рутину",
    ],
    result: "получилась отдельная серия о рабочей рутине бизнеса во время отпуска владелицы.",
    viewHref: "https://vk.ru/clip867298362_456239069",
    viewLabel: "Смотреть ролик",
  },
  {
    title: "Мультфильм «Ассистент-миллионер»",
    tag: "AI-мультфильм / Ассистент / Бизнес",
    desc: "Мультфильм про Олега и робота Чипа, которые разбираются с задачами героя. Собрала историю о том, как AI-помощник помогает владельцу бизнеса справляться с рабочей рутиной.",
    image: "/assets/assistant-millioner.webp",
    bullets: [
      "собрала сюжет про Олега и робота Чипа",
      "подготовила кадры, озвучку и короткий мультфильм",
      "показала работу AI-помощника с задачами владельца бизнеса",
    ],
    result: "получился отдельный мультфильм о взаимодействии владельца бизнеса и робота-помощника.",
    viewHref: "https://vk.ru/clip867298362_456239062",
    viewLabel: "Смотреть ролик",
  },
  {
    title: "AI-ролик «Сабо в необычных материалах»",
    tag: "AI-видео / Бренд обуви / Рилс",
    desc: "Рилс для бренда медицинской обуви: одни и те же сабо по очереди превращаются в 14 материалов, от меха и торта до сыра и пайеток. В конце зритель выбирает любимую пару и пишет её номер в комментариях.",
    image: "/assets/sabo-v-materialah.webp",
    video: "/assets/sabo-v-materialah.mp4",
    bullets: [
      "нарисовала 14 вариантов сабо по фото настоящей модели",
      "оживила каждый кадр в AI-видео",
      "подобрала звуки под материалы",
      "сделала объёмные надписи и номера материалов",
      "собрала вертикальный рилс на 42 секунды",
    ],
    result: "получился рилс-игра для вовлечения: зритель выбирает понравившиеся сабо и пишет номер в комментариях.",
  } as PortfolioItem,
];

const steps = [
  "Разбираем задачу",
  "Выбираем AI-инструменты",
  "Собираем структуру и визуал",
  "Тестируем результат",
  "Передаём готовое решение и объясняем, как пользоваться",
];

const contacts = [
  { label: "Telegram", href: "https://t.me/Vikey_shel" },
  { label: "WhatsApp", href: "https://wa.me/79081747077", detail: "89081747077", copy: "89081747077" },
  { label: "VK", href: "https://vk.com/id867298362" },
  { label: "Email", href: "mailto:dubobrik@list.ru", detail: "dubobrik@list.ru", copy: "dubobrik@list.ru" },
  { label: "MAX", href: "https://max.ru/u/f9LHodD0cOKqFcs6UZJNI7fMntxJ8xCv4X4bwued0XRebPD3LFvJ6CgS3cA" },
];

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <About />
      <Certificates />
      <Help />
      <Agents />
      <Services />
      <Portfolio />
      <Cartoons />
      <Process />
      <Vibe />
      <Calculator />
      <Contact />
      <Footer />
      <WidgetBoundary>
        <Suspense fallback={null}>
          <AiConsultantWidget />
        </Suspense>
      </WidgetBoundary>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 glass">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-sm font-bold text-primary-foreground">V</span>
          <span className="font-display text-lg font-semibold">Студия Vikey AI</span>
        </a>
        <nav className="hidden gap-6 lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-muted-foreground transition hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>
        <button
          aria-label="Меню"
          className="lg:hidden rounded-md border border-border p-2"
          onClick={() => setOpen((v) => !v)}
        >
          <div className="space-y-1">
            <span className="block h-0.5 w-5 bg-foreground" />
            <span className="block h-0.5 w-5 bg-foreground" />
            <span className="block h-0.5 w-5 bg-foreground" />
          </div>
        </button>
      </div>
      {open && (
        <div className="border-t border-border lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-4 py-3">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm text-muted-foreground"
              >
                {n.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

const InteractiveVLogo = lazy(() => import("@/components/InteractiveVLogo"));

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-hero">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:py-28">
        <div className="min-w-0">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-neon" /> Vikey AI — студия Виктории Шелих
          </div>
          <h1 className="font-display text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
            AI-решения для <span className="text-gradient">бизнеса, контента</span> и автоматизации
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Помогаю быстро находить, упаковывать и внедрять AI-инструменты под реальные задачи: сайты, визуал, чат-боты, контент и рабочие процессы.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#contact" className="rounded-lg bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:opacity-95">
              Обсудить задачу
            </a>
            <a href="#portfolio" className="rounded-lg border border-border bg-card/40 px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-card">
              Посмотреть портфолио
            </a>
          </div>
        </div>
        <div className="relative mx-auto flex w-full max-w-md flex-col items-center gap-5">
          <div className="relative w-full">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-primary opacity-30 blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl border border-border shadow-glow">
            <img
              src={heroAsset}
              alt="Vikey AI — Виктория"
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
          </div>
          <Suspense fallback={<div className="h-44 w-44 shrink-0 sm:h-52 sm:w-52" aria-hidden="true" />}>
            <InteractiveVLogo />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      {eyebrow && <div className="mb-2 text-xs font-medium uppercase tracking-widest text-neon">{eyebrow}</div>}
      <h2 className="max-w-3xl text-3xl font-bold sm:text-4xl md:text-5xl">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.2fr] md:py-24">
        <div className="relative mx-auto w-full max-w-sm md:mx-0">
          <div className="absolute -inset-3 rounded-2xl bg-gradient-primary opacity-25 blur-xl" />
          <img
            src={aboutAsset}
            alt="Виктория / Vikey AI"
            className="relative rounded-2xl border border-border object-cover shadow-card"
          />
        </div>
        <div className="min-w-0">
          <div className="mb-2 text-xs font-medium uppercase tracking-widest text-neon">Обо мне</div>
          <h2 className="text-3xl font-bold sm:text-4xl">Виктория Шелих, основатель студии Vikey AI</h2>
          {/* Текст одобрен Викторией 14.11.2026 (specs/2026-11-14-vikey-agenty/sajt-teksty.md, «Обо мне») */}
          <p className="mt-5 text-muted-foreground">
            До нейросетей я работала в IT. Продавала сложные технологические решения крупным компаниям и государственным заказчикам, занималась информационной безопасностью: аттестовала рабочие места для госструктур, ставила средства защиты, готовила документы для регулятора
          </p>
          <p className="mt-4 text-muted-foreground">
            Потом познакомилась с ИИ-инструментами и захотела делать на них свои продукты для бизнеса. Сейчас собираю ИИ-агентов и ассистентов, сайты, Telegram-ботов, визуал и видео, автоматизирую рутину
          </p>
          <p className="mt-4 text-muted-foreground">
            Опыт в безопасности остался со мной, из него вырос мой метод «AI без риска». Перед запуском смотрю, где будут храниться данные, какие из них чувствительные, есть ли политика обработки и поле согласия. Все риски называю заранее (и что будет, если их не закрыть), а решение остаётся за вами
          </p>
          <p className="mt-4 text-muted-foreground">
            Работаю сама и веду каждый проект лично. ИИ подключаю только там, где он нужен. Готовое сдаю вместе с объяснением, как этим пользоваться. Клиенты благодарят за скорость и за то, как черновая картинка превращается в видео для продаж (меня даже называли «кудесницей»)
          </p>
          <p className="mt-4 text-muted-foreground">
            Учусь постоянно и активно слежу за развитием ИИ (он меняется очень быстро), чтобы предлагать вам то, что работает сейчас
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {["ИИ-агенты", "ИИ-ассистенты", "Telegram-боты", "Сайты", "Автоматизация", "Защита данных"].map((t) => (
              <div key={t} className="rounded-lg border border-border bg-card/50 px-3 py-2 text-center text-xs text-muted-foreground">
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Help() {
  return (
    <Section id="help" eyebrow="Чем помогаю" title="Практические направления для бизнеса и экспертов">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {help.map((h, i) => (
          <a
            key={h}
            href="#calc"
            aria-label={`${h} — перейти к калькулятору`}
            className="group rounded-xl border border-border bg-card/50 p-5 transition hover:-translate-y-0.5 hover:border-neon/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60"
          >
            <div className="mb-3 grid h-9 w-9 place-items-center rounded-lg bg-gradient-primary text-sm font-bold text-primary-foreground">
              {i + 1}
            </div>
            <p className="text-sm text-foreground">{h}</p>
          </a>
        ))}
      </div>
    </Section>
  );
}

// Блок одобрен Викторией 14.11.2026 (specs/2026-11-14-vikey-agenty/sajt-teksty.md, блок 2)
const agentCards = [
  {
    title: "ИИ-ассистент",
    sub: "разговаривает с людьми",
    items: [
      "отвечает клиентам по вашей базе: цены «от», сроки, порядок работы",
      "записывает на встречу или замер и напоминает накануне",
      "собирает заявки из разных мест в одну очередь, чтобы ни одна не потерялась ночью или в выходные",
    ],
  },
  {
    title: "ИИ-агент",
    sub: "работает с данными",
    items: [
      "каждое утро присылает в Telegram сводку: новые заявки, кто без ответа, где горят сроки",
      "готовит черновики писем и документов по вашему шаблону (решение остаётся за вами)",
      "напоминает вам и сотрудникам, пока задача не закрыта: с клиентом не связались, обратную связь не дали",
      "следит за сроками и предупреждает заранее, а не когда уже поздно",
    ],
  },
];

const agentSteps = [
  "Выбираем одну задачу, которая отнимает больше всего времени",
  "Собираю помощника под ваши таблицы и чаты",
  "Проверяем на ваших данных и доводим. С первого раза может встать не идеально (таблицы у всех свои), но это правится",
];

function Agents() {
  return (
    <section id="agenty" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="mb-2 text-xs font-medium uppercase tracking-widest text-neon">ИИ-агенты и ассистенты</div>
        <h2 className="max-w-3xl text-3xl font-bold sm:text-4xl md:text-5xl">ИИ-помощник для вашего бизнеса</h2>
        <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
          Ассистент похож на администратора: отвечает клиентам по вашим правилам и записывает их. Агент похож на помощника, который сам собирает данные из таблиц, почты и календаря и приносит готовый результат
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {agentCards.map((c) => (
            <article key={c.title} className="rounded-2xl border border-border bg-card/50 p-6">
              <h3 className="text-xl font-semibold">{c.title}</h3>
              <div className="mt-1 text-sm text-neon">{c.sub}</div>
              <ul className="mt-4 space-y-2">
                {c.items.map((t) => (
                  <li key={t} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">Что остаётся за вами:</span> итоговая цена, решения и живой разговор с клиентом
        </p>
        <h3 className="mt-10 text-xl font-semibold">Как собираем</h3>
        <ol className="mt-4 grid gap-3 md:grid-cols-3">
          {agentSteps.map((s, i) => (
            <li key={s} className="flex gap-3 rounded-xl border border-border bg-card/50 p-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-primary text-sm font-bold text-primary-foreground">{i + 1}</span>
              <span className="pt-1 text-sm text-muted-foreground">{s}</span>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl leading-relaxed text-foreground">
          Когда утро начинается с чатов и таблиц, напишите, покажу демо, как это выглядит
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href="#calc" className="rounded-lg bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:opacity-95">
            Обсудить задачу
          </a>
          <a href="/ii-agenty-dlya-biznesa/" className="rounded-lg border border-border bg-card/40 px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-card">
            Подробнее про ИИ-агентов
          </a>
          <a href="/ii-assistent-dlya-biznesa/" className="rounded-lg border border-border bg-card/40 px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-card">
            Подробнее про ИИ-ассистента
          </a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="border-t border-border bg-card/20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="mb-2 text-xs font-medium uppercase tracking-widest text-neon">Услуги</div>
        <h2 className="max-w-3xl text-3xl font-bold sm:text-4xl md:text-5xl">Что можно заказать</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card">
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl border border-[#8B7BC8]/30 bg-[#8B7BC8]/10 text-lg text-[#8B7BC8]">
                {s.icon}
              </div>
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              {s.href ? (
                <a href={s.href} className="mt-4 inline-flex text-sm font-semibold text-neon transition hover:text-neon/80">
                  Подробнее →
                </a>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

type PortfolioItem = (typeof portfolio)[number] & {
  subtitle?: string;
  desc?: string;
  href?: string;
  image?: string;
  cardImage?: string;
  modalImage?: string;
  cardWidth?: number;
  cardHeight?: number;
  bullets?: string[];
  result?: string;
  newsHref?: string;
  caseHref?: string;
  viewHref?: string;
  viewLabel?: string;
  full?: string;
  contain?: boolean;
  focus?: string;
  video?: string;
};

function PortfolioCard({ p, i }: { p: PortfolioItem; i: number }) {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const card = (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card">
      {p.video && playing ? (
        <div className="bg-hero p-4">
          <video
            src={p.video}
            poster={p.image}
            controls
            playsInline
            autoPlay
            preload="metadata"
            className="mx-auto block max-h-[70vh] w-full max-w-sm rounded-xl bg-black"
          />
        </div>
      ) : (
      <div className={`relative overflow-hidden bg-hero ${p.bullets ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
        {p.image ? (
          <img
            src={p.cardImage ?? p.image}
            srcSet={p.modalImage ? `${p.cardImage} 1100w, ${p.modalImage} 1400w` : undefined}
            sizes="(max-width: 768px) 100vw, 600px"
            width={p.cardWidth ?? 1600}
            height={p.cardHeight ?? 900}
            alt={p.title}
            style={p.focus ? { objectPosition: p.focus } : undefined}
            className={`h-full w-full transition duration-500 group-hover:scale-105 ${p.contain ? "object-contain" : "object-cover"}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <>
            <div className="absolute inset-0 opacity-40" style={{
              background: `radial-gradient(circle at ${20 + i*10}% ${30 + i*8}%, oklch(0.82 0.16 195 / .6), transparent 60%)`
            }} />
            <div className="absolute inset-0 grid place-items-center">
              <div className="font-display text-3xl font-bold text-gradient">0{i + 1}</div>
            </div>
          </>
        )}
      </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="text-xs text-neon">{p.tag}</div>
        <div className="mt-1 font-semibold">{p.title}</div>
        {p.subtitle ? <div className="mt-1 text-sm text-muted-foreground">{p.subtitle}</div> : null}
        {p.desc ? <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p> : null}
        {p.bullets && open ? (
          <div className="mt-4 rounded-xl border border-border bg-background/40 p-4">
            {p.full ? <p className="mb-3 text-sm text-muted-foreground">{p.full}</p> : null}
            <div className="text-xs font-medium uppercase tracking-wider text-neon">Что сделано с помощью AI</div>
            <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
              {p.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-neon">—</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            {p.result ? (
              <p className="mt-3 text-sm text-foreground">
                <span className="font-semibold">Результат: </span>
                {p.result}
              </p>
            ) : null}
          </div>
        ) : null}
        {p.bullets || p.newsHref || p.caseHref || p.viewHref || p.video ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {p.video ? (
              <button
                type="button"
                onClick={() => setPlaying((v) => !v)}
                className="min-h-11 rounded-lg border border-neon/40 bg-neon/10 px-4 py-2.5 text-sm font-semibold text-neon transition hover:bg-neon/20"
              >
                {playing ? "Скрыть видео" : "Смотреть видео"}
              </button>
            ) : null}
            {p.bullets ? (
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="min-h-11 rounded-lg border border-border bg-card/60 px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-card"
              >
                {open ? "Свернуть" : p.caseHref ? "Что сделано" : "Подробнее о кейсе"}
              </button>
            ) : null}
            {p.caseHref ? (
              <a
                href={p.caseHref}
                className="min-h-11 rounded-lg border border-neon/40 bg-neon/10 px-4 py-2.5 text-sm font-semibold text-neon transition hover:bg-neon/20"
              >
                Подробнее о кейсе →
              </a>
            ) : null}
            {p.viewHref ? (
              <a
                href={p.viewHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 rounded-lg border border-neon/40 bg-neon/10 px-4 py-2.5 text-sm font-semibold text-neon transition hover:bg-neon/20"
              >
                {p.viewLabel || "Посмотреть сайт"}
              </a>
            ) : null}
            {p.newsHref ? (
              <a
                href={p.newsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 rounded-lg border border-neon/40 bg-neon/10 px-4 py-2.5 text-sm font-semibold text-neon transition hover:bg-neon/20"
              >
                Официальная новость
              </a>
            ) : null}
          </div>
        ) : null}
        {p.href ? (
          <div className="mt-3 text-sm text-neon transition group-hover:text-neon/80">Открыть →</div>
        ) : null}
      </div>
    </div>
  );
  return p.href ? (
    <a href={p.href} target="_blank" rel="noopener noreferrer" className="block">
      {card}
    </a>
  ) : (
    card
  );
}

function Portfolio() {
  return (
    <Section id="portfolio" eyebrow="Портфолио" title="Реальные проекты и кейсы">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {(portfolio as PortfolioItem[]).map((p, i) => (
          <div key={p.title} className={p.bullets ? "sm:col-span-2" : undefined}>
            <PortfolioCard p={p} i={i} />
          </div>
        ))}
      </div>
    </Section>
  );
}

function Cartoons() {
  return (
    <Section id="multiki" eyebrow="Мультики" title="AI-мультфильмы про малый бизнес">
      <p className="mx-auto max-w-2xl text-sm text-muted-foreground sm:text-base">
        Собрала короткие истории о том, как AI помогает героям справляться с рабочими задачами.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cartoons.map((p, i) => (
          <PortfolioCard key={p.title} p={p} i={i} />
        ))}
      </div>
    </Section>
  );
}


function Process() {
  return (
    <section id="process" className="border-t border-border bg-card/20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="mb-2 text-xs font-medium uppercase tracking-widest text-neon">Как проходит работа</div>
        <h2 className="max-w-3xl text-3xl font-bold sm:text-4xl md:text-5xl">Прозрачный процесс от задачи до результата</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s} className="relative rounded-2xl border border-border bg-card p-5">
              <div className="mb-3 font-display text-2xl font-bold text-gradient">{i + 1}</div>
              <div className="text-sm text-foreground">{s}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Vibe() {
  return (
    <Section id="vibe" eyebrow="Vibe Coding" title="Создание цифровых решений с AI">
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-card">
        <p className="text-base text-muted-foreground sm:text-lg">
          <span className="text-foreground font-semibold">Vibe Coding</span> — это создание сайтов и цифровых решений с помощью AI, где человек задаёт смысл, структуру и задачу, а AI помогает быстро собрать рабочий результат.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {["Смысл и задача", "AI-инструменты", "Готовый результат"].map((t) => (
            <div key={t} className="rounded-xl border border-border bg-background/50 p-4 text-sm">
              {t}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// Список услуг калькулятора — редактируется в одном месте
type CalcService = { key: string; label: string; price: number };

const CALC_SERVICES: CalcService[] = [
  { key: "agent", label: "ИИ-агент или ассистент под ключ", price: 20000 },
  { key: "landing", label: "Лендинг", price: 6000 },
  { key: "site", label: "Многостраничный сайт", price: 10000 },
  { key: "shop", label: "Интернет-магазин", price: 18000 },
  { key: "logo", label: "Логотип", price: 2500 },
  { key: "brand", label: "Фирменный стиль", price: 7000 },
  { key: "print", label: "Полиграфия: визитки, буклеты", price: 2000 },
  { key: "bot", label: "Создание бота", price: 5000 },
  { key: "avatar", label: "Цифровой аватар / AI-видео", price: 5000 },
  { key: "other", label: "Другое", price: 1000 },
];

const TELEGRAM_URL = "https://t.me/Vikey_shel";
const WHATSAPP_PHONE = "79081747077";
const MAX_URL =
  "https://max.ru/u/f9LHodD0cOKqFcs6UZJNI7fMntxJ8xCv4X4bwued0XRebPD3LFvJ6CgS3cA";

const CHANNEL_LABEL: Record<string, string> = {
  telegram: "Telegram",
  whatsapp: "WhatsApp",
  email: "Email",
  phone: "Телефон",
};

function Calculator() {
  const options = CALC_SERVICES;

  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [channel, setChannel] = useState<"telegram" | "whatsapp" | "email" | "phone">("telegram");
  const [form, setForm] = useState({ name: "", contact: "" });
  const [agree, setAgree] = useState(false);
  const [sent, setSent] = useState(false);

  const total = useMemo(
    () => options.reduce((sum, o) => sum + (selected[o.key] ? o.price : 0), 0),
    [selected]
  );

  const contactPlaceholder =
    channel === "telegram" ? "@username или номер"
    : channel === "whatsapp" ? "Номер телефона"
    : channel === "email" ? "you@example.com"
    : "+7 900 000 00 00";
  const contactType = channel === "email" ? "email" : channel === "phone" ? "tel" : "text";

  const canSubmit = agree && form.name.trim() && form.contact.trim();

  const message = useMemo(() => {
    const services = options.filter((o) => selected[o.key]).map((o) => `• ${o.label} — от ${o.price.toLocaleString("ru-RU")} ₽`);
    return [
      "Заявка с сайта Vikey AI",
      `Имя: ${form.name.trim()}`,
      services.length ? `Услуги:\n${services.join("\n")}` : "Услуги: не выбраны",
      `Предварительная оценка: от ${total.toLocaleString("ru-RU")} ₽`,
      `Способ связи: ${CHANNEL_LABEL[channel]}`,
      `Контакт: ${form.contact.trim()}`,
    ].join("\n");
  }, [options, selected, form, total, channel]);

  const tgHref = `${TELEGRAM_URL}?text=${encodeURIComponent(message)}`;
  const waHref = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSent(true);
  };


  return (
    <Section id="calc" eyebrow="Калькулятор" title="Оцените задачу">
      <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted-foreground sm:text-base">
        Выберите направления, которые вам нужны. Калькулятор покажет предварительную
        стоимость, а точную смету я подготовлю после короткого разбора задачи.
      </p>
      <div className="mt-8 rounded-3xl bg-[oklch(0.97_0.01_240)] p-4 sm:p-6 md:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {options.map((o) => {
              const active = !!selected[o.key];
              return (
                <button
                  key={o.key}
                  type="button"
                  onClick={() => setSelected((s) => ({ ...s, [o.key]: !s[o.key] }))}
                  className={`flex items-center gap-4 rounded-2xl bg-white p-4 text-left shadow-sm ring-1 transition ${
                    active ? "ring-2 ring-[oklch(0.6_0.18_265)]" : "ring-black/5 hover:ring-black/10"
                  }`}
                >
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition ${
                      active ? "border-[oklch(0.6_0.18_265)] bg-[oklch(0.6_0.18_265)]" : "border-slate-300"
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-slate-900">{o.label}</span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block text-sm font-semibold text-slate-700">
                      от {o.price.toLocaleString("ru-RU")} ₽
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-6 lg:sticky lg:top-24 lg:self-start">
            <div className="text-xs font-medium text-slate-500">Предварительная оценка</div>
            {total === 0 ? (
              <p className="mt-3 text-sm text-slate-500">
                Выберите хотя бы одно направление, чтобы увидеть предварительную оценку.
              </p>
            ) : (
              <div className="mt-2">
                <div className="font-display text-3xl font-bold text-[oklch(0.6_0.18_265)]">
                  от {total.toLocaleString("ru-RU")} ₽
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Точная стоимость зависит от объёма, сроков, исходных материалов и сложности задачи.
                </p>
              </div>
            )}

            {sent ? (
              <div className="mt-5 space-y-3">
                <div className="rounded-xl bg-[oklch(0.96_0.05_180)] p-4 text-sm text-slate-700">
                  Заявка готова. Отправьте её Виктории удобным способом.
                </div>
                <a
                  href={tgHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-lg bg-[oklch(0.6_0.18_265)] px-4 py-3 text-center text-sm font-semibold text-white transition hover:opacity-95"
                >
                  Отправить в Telegram
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-lg bg-[oklch(0.62_0.16_155)] px-4 py-3 text-center text-sm font-semibold text-white transition hover:opacity-95"
                >
                  Отправить в WhatsApp
                </a>
                <a
                  href={MAX_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-lg bg-[oklch(0.55_0.2_30)] px-4 py-3 text-center text-sm font-semibold text-white transition hover:opacity-95"
                >
                  Отправить в MAX
                </a>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600"
                >
                  Изменить заявку
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Ваше имя"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[oklch(0.6_0.18_265)] focus:outline-none"
                />
                <div>
                  <div className="mb-1.5 text-xs font-medium text-slate-600">Удобный способ связи</div>
                  <div className="grid grid-cols-4 gap-1.5 rounded-lg bg-slate-100 p-1">
                    {(["telegram", "whatsapp", "email", "phone"] as const).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setChannel(c)}
                        className={`rounded-md px-1 py-1.5 text-xs font-medium transition ${
                          channel === c ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                        }`}
                      >
                        {c === "phone" ? "Телефон" : c === "email" ? "Email" : c === "telegram" ? "Telegram" : "WhatsApp"}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type={contactType}
                  required
                  placeholder={contactPlaceholder}
                  value={form.contact}
                  onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[oklch(0.6_0.18_265)] focus:outline-none"
                />
                <label className="flex items-start gap-2 text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[oklch(0.6_0.18_265)]"
                    required
                  />
                  <span>
                    Нажимая кнопку «Оставить заявку», я даю согласие на обработку персональных данных и принимаю{" "}
                    <Link to="/privacy" target="_blank" className="text-[oklch(0.6_0.18_265)] underline">
                      Политику обработки персональных данных
                    </Link>
                    .
                  </span>
                </label>
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="w-full rounded-lg bg-[oklch(0.6_0.18_265)] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Оставить заявку
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const handleCopy = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLabel(label);
      setTimeout(() => setCopiedLabel((current) => (current === label ? null : current)), 2000);
    } catch {
      /* ignore unsupported environments */
    }
  };

  return (
    <section id="contact" className="border-t border-border bg-hero">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="mb-2 text-xs font-medium uppercase tracking-widest text-neon">Контакты</div>
        <h2 className="max-w-3xl text-3xl font-bold sm:text-4xl md:text-5xl">Напишите — обсудим задачу</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Выберите удобный канал связи. Отвечаю быстро в рабочее время.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {contacts.map((c) => {
            const item = c as { label: string; href: string; detail?: string; copy?: string };
            const isCopied = copiedLabel === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center rounded-xl border border-border bg-card/60 p-4 text-center text-sm font-semibold transition hover:border-neon/60 hover:shadow-glow"
              >
                <span>{item.label}</span>
                {item.detail ? (
                  <span className="mt-1 text-xs font-normal text-muted-foreground break-all">{item.detail}</span>
                ) : null}
                {item.copy ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleCopy(item.label, item.copy!);
                    }}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-neon/10 px-2.5 py-1 text-xs font-medium text-neon transition hover:bg-neon/20"
                    aria-label={`Скопировать ${item.label}`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Скопировано
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Копировать
                      </>
                    )}
                  </button>
                ) : null}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:px-6">
        <div>© {new Date().getFullYear()} Vikey AI — студия Виктории Шелих. Все права защищены.</div>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <a href="/gaidy/" className="transition hover:text-foreground">
            Гайды
          </a>
          <Link to="/privacy" className="transition hover:text-foreground">
            Политика обработки персональных данных
          </Link>
          <span className="hidden sm:inline">AI-решения для бизнеса, контента и автоматизации</span>
        </div>
      </div>
    </footer>
  );
}
