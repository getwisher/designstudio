/**
 * Типы контента сайта ENTERIOR. Данные — в `content/site.ts` (его перезаписывает редактор /edit).
 * Новый тип секции = добавить сюда в union `Section` и в реестр `components/sections/index.ts`.
 */

export type Photo = {
  src: string;
  alt: string;
  /** Короткая подпись под фото (необязательно). */
  caption?: string;
  /** Точка кадрирования для object-position, по умолчанию "50% 50%". */
  focus?: string;
};

/** Проект с фотографиями: карточка в «Проектах», по клику открывается галерея. */
export type Project = {
  title: string;
  /** Тип объекта: «Квартира», «Кухня-гостиная»… */
  kind: string;
  /** Имя дизайнера, если известно. Пусто — не показываем. */
  designer: string;
  /** Отметка статуса: «Дизайн-проект», «Реализованный проект», «Визуализация». Только если известно. */
  status: string;
  text: string;
  cover: Photo;
  photos: Photo[];
};

/** Проект без фото на сайте: строка в списке «Ещё в работе мастерской». */
export type ProjectNote = {
  title: string;
  kind: string;
  designer: string;
  status: string;
};

export type Room = { name: string; text: string; photo: Photo };

export type Direction = {
  title: string;
  /** С каким поводом приходят: «Новая квартира…». */
  intent: string;
  text: string;
  includes: string[];
};

export type Step = { title: string; text: string };

export type Offer = { value: string; title: string; text: string };

export type Voice = { text: string; author: string };

export type Office = { city: string; address: string; map: string };

export type HeroSection = {
  type: "hero";
  id: string;
  /** Скрыть секцию со страницы, не удаляя данные. */
  hidden?: boolean;
  variant: "statement";
  eyebrow: string;
  title: string;
  lead: string;
  photo: Photo;
};

export type ProjectsSection = {
  type: "projects";
  id: string;
  hidden?: boolean;
  variant: "editorial";
  title: string;
  lead: string;
  projects: Project[];
  moreTitle: string;
  more: ProjectNote[];
  moreLink: string;
};

export type TourSection = {
  type: "tour";
  id: string;
  hidden?: boolean;
  variant: "sticky";
  title: string;
  lead: string;
  meta: string;
  rooms: Room[];
};

export type StudioSection = {
  type: "studio";
  id: string;
  hidden?: boolean;
  variant: "editorial";
  title: string;
  text: string;
  facts: { title: string; text: string }[];
  teamTitle: string;
  team: string[];
  teamRole: string;
  photo: Photo;
};

export type ServicesSection = {
  type: "services";
  id: string;
  hidden?: boolean;
  variant: "rows";
  title: string;
  directions: Direction[];
  note: string;
};

export type ProcessSection = {
  type: "process";
  id: string;
  hidden?: boolean;
  variant: "steps";
  title: string;
  steps: Step[];
};

export type OffersSection = {
  type: "offers";
  id: string;
  hidden?: boolean;
  variant: "ledger";
  title: string;
  /** Срок действия, как показать: «до 31 октября 2026». */
  until: string;
  offers: Offer[];
  note: string;
};

export type VoicesSection = {
  type: "voices";
  id: string;
  hidden?: boolean;
  variant: "quotes";
  title: string;
  note: string;
  voices: Voice[];
};

export type ContactSection = {
  type: "contact";
  id: string;
  hidden?: boolean;
  variant: "dark";
  title: string;
  text: string;
  hoursNote: string;
};

export type Section =
  | HeroSection
  | ProjectsSection
  | TourSection
  | StudioSection
  | ServicesSection
  | ProcessSection
  | OffersSection
  | VoicesSection
  | ContactSection;

export type Business = {
  name: string;
  descriptor: string;
  phoneDisplay: string;
  phoneE164: string;
  vk: string;
  /** Ссылка «написать сообщение сообществу». */
  vkMessage: string;
  offices: Office[];
};

/** Подписи кнопок: одна подпись на одно действие по всему сайту. */
export type Actions = {
  discuss: string;
  projects: string;
  call: string;
  write: string;
  ask: string;
};

export type NavItem = { href: string; label: string };

export type Assistant = { enabled: boolean; greeting: string; quickQuestions: string[]; extraInstructions: string };
