import { MessageCircle, Phone } from "lucide-react";
import { useBusiness } from "@/components/BusinessContext";
import { phoneHref, whatsappHref } from "@/lib/contact";

export function FloatingContact() {
  const { business } = useBusiness();

  return (
    <>
      <a
        href={whatsappHref(business.whatsapp, `Hello ${business.name}, I need a service.`)}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 hidden size-15 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:-translate-y-1 hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-4 md:grid"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="size-7" />
      </a>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_rgba(15,23,42,0.12)] backdrop-blur-xl md:hidden">
        <a href={phoneHref(business.phone)} className="button-secondary min-h-12 justify-center rounded-xl">
          <Phone className="size-5" />
          {business.labels.callNow}
        </a>
        <a
          href={whatsappHref(business.whatsapp, `Hello ${business.name}, I need a service.`)}
          target="_blank"
          rel="noreferrer"
          className="button-primary min-h-12 justify-center rounded-xl"
        >
          <MessageCircle className="size-5" />
          {business.labels.bookWhatsApp}
        </a>
      </div>
    </>
  );
}
