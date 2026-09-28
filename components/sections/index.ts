import { createElement, type ComponentType } from "react";
import type { Section } from "@/content/site";
import { Hero } from "./Hero";
import { Projects } from "./Projects";
import { Tour } from "./Tour";
import { Studio } from "./Studio";
import { Services } from "./Services";
import { Process } from "./Process";
import { Offers } from "./Offers";
import { Voices } from "./Voices";
import { Contact } from "./Contact";

/** Реестр: type секции → компонент. Новый тип секции = добавить сюда и в union `Section`. */
type Registry = { [K in Section["type"]]: ComponentType<{ section: Extract<Section, { type: K }> }> };

export const registry: Registry = {
  hero: Hero,
  projects: Projects,
  tour: Tour,
  studio: Studio,
  services: Services,
  process: Process,
  offers: Offers,
  voices: Voices,
  contact: Contact,
};

export function SectionRenderer({ section }: { section: Section }) {
  const Component = registry[section.type] as ComponentType<{ section: Section }>;
  return createElement(Component, { section });
}
