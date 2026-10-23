import Image from "next/image";
import { CONTACT, NAV } from "@/lib/data";
import Subscribe from "@/components/Subscribe";

const LINKS = [...NAV, { id: "story", label: "Our Story" }, { id: "shala", label: "Our Shala" }];

const SOCIAL = [
  { href: CONTACT.instagram, icon: "instagram-logo.svg", label: "Instagram" },
  { href: CONTACT.facebook, icon: "facebook.svg", label: "Facebook" },
  { href: CONTACT.whatsapp, icon: "whatsapp-logo.svg", label: "WhatsApp" },
];

export default function Footer() {
  return (
    // Fixed height on desktop (--footer-h) so it shares the last screen with Contact.
    <footer data-nav="dark" className="flex flex-col bg-night text-white/70 fit:h-[var(--footer-h)]">
      {/* Balinese temple skyline from the original site, in gold */}
      <div data-nav="light" className="shrink-0 bg-white">
        <div aria-hidden className="skyline h-[56px] w-full opacity-70 fit:h-[clamp(2.75rem,6.5vh,4.75rem)]" />
      </div>

      <div className="wrap grid flex-1 content-center gap-10 py-12 md:grid-cols-12 md:gap-8 fit:py-0">
        <div className="md:col-span-4">
          <Image src="/images/logo-umah-shakti.svg" alt="Umah Shakti" width={180} height={46} />
          <p className="mt-3 max-w-xs text-sm leading-relaxed">{CONTACT.address}</p>
          <div className="mt-4 flex gap-2.5">
            {SOCIAL.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition-colors hover:border-gold hover:bg-gold"
              >
                <Image src={`/images/${s.icon}`} alt="" width={16} height={16} className="brightness-0 invert" />
              </a>
            ))}
          </div>
        </div>

        <nav className="grid grid-cols-2 content-start gap-x-6 gap-y-2 md:col-span-4" aria-label="Footer">
          {LINKS.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="tap navtype text-white/70 transition-colors hover:text-gold">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="md:col-span-4">
          <Subscribe />
        </div>
      </div>

      <div className="shrink-0 border-t border-white/10">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-3 text-sm text-white/60">
          <p>© 2026 Umah Shakti Yoga · Sanur, Bali</p>
          <a
            href="https://www.anandamarga.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="tap flex items-center gap-3 transition-colors hover:text-white"
          >
            Our teaching draws on the path of
            <span className="rounded bg-white px-2 py-1">
              <Image src="/images/ananda-marga-logo.png" alt="Ananda Marga" width={120} height={32} className="h-5 w-auto" />
            </span>
          </a>
          <a href="#top" className="tap transition-colors hover:text-gold">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
