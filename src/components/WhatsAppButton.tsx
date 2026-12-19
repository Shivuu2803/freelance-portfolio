import { whatsappLink } from "@/lib/site";
import { Icon } from "./Icon";

/** Floating "chat on WhatsApp" button, bottom-right. Icon-only on phones, labelled on larger screens. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with me on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25d366] p-3.5 font-semibold text-[#0b3d20] shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] transition hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25d366] sm:px-5"
    >
      <Icon name="chat" className="size-6 sm:size-5" />
      <span className="hidden text-sm sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
