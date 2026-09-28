"use client";

import { actions, assistant } from "@/content/site";
import { CHAT_OPEN_EVENT } from "@/lib/assistant/shared";

/** Открыть ИИ-помощника. Если помощник выключен в /edit, кнопки нет. */
export function AskButton({ className = "" }: { className?: string }) {
  if (!assistant.enabled) return null;
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CHAT_OPEN_EVENT))}
      className={`block min-h-11 text-small font-medium underline decoration-1 underline-offset-4 transition-colors ${className}`}
    >
      {actions.ask}
    </button>
  );
}
