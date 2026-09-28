import { ArrowUpRight } from "lucide-react";
import { business, type NavItem } from "@/content/site";
import { telLink } from "@/lib/links";

export function SiteFooter({ nav }: { nav: NavItem[] }) {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark bg-dark text-on-dark">
      <div className="wrap grid-12 gap-y-10 border-t border-on-dark-muted/30 py-14">
        <div className="col-span-full md:col-span-4">
          <p className="text-[1.25rem] font-semibold tracking-[0.14em]">{business.name}</p>
          <p className="mt-1 text-small text-on-dark-muted">{business.descriptor} полного цикла</p>
        </div>
        <nav aria-label="Меню в подвале" className="col-span-2 md:col-span-2 lg:col-span-2 lg:col-start-6">
          <ul className="flex flex-col gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="inline-flex min-h-11 items-center text-on-dark-muted transition-colors hover:text-on-dark">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-span-full flex flex-col gap-1 md:col-span-2 lg:col-span-4 lg:col-start-9">
          <a href={telLink} className="inline-flex min-h-11 items-center font-medium">
            {business.phoneDisplay}
          </a>
          {business.offices.map((o) => (
            <p key={o.city} className="text-small text-on-dark-muted">
              {o.city}, {o.address}
            </p>
          ))}
          <a href={business.vk} target="_blank" rel="noopener noreferrer" className="link mt-3 w-fit text-small">
            Сообщество во ВКонтакте
            <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
          </a>
        </div>
        <p className="col-span-full text-small text-on-dark-muted">
          © {year} {business.name}. Сайт не собирает и не хранит персональные данные: связь только по телефону и в VK.
        </p>
      </div>
    </footer>
  );
}
