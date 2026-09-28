import { assistant, nav, sections } from "@/content/site";
import { SectionRenderer } from "@/components/sections";
import { Header } from "@/components/ui/Header";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { ChatWidget } from "@/components/ui/chat/ChatWidget";

export default function Page() {
  const visible = sections.filter((s) => !s.hidden);
  const ids = new Set(visible.map((s) => `#${s.id}`));
  // В меню только пункты видимых секций
  const menu = nav.filter((n) => ids.has(n.href));
  const contactId = visible.find((s) => s.type === "contact")?.id;
  const contactHref = contactId ? `#${contactId}` : `#${visible[0]?.id ?? "top"}`;

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] bg-accent px-4 py-3 text-on-accent focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        К содержимому
      </a>
      <Header nav={menu} contactHref={contactHref} withAssistant={assistant.enabled} />
      <main id="main">
        {visible.map((section) => (
          <SectionRenderer key={section.id} section={section} />
        ))}
      </main>
      <SiteFooter nav={menu} />
      {assistant.enabled ? <ChatWidget /> : null}
    </>
  );
}
