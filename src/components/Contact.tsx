import { CONTACT } from "@/lib/data";

const ROWS = [
  { k: "Visit", v: CONTACT.address, href: CONTACT.maps },
  { k: "Write", v: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { k: "WhatsApp", v: CONTACT.phone, href: CONTACT.whatsapp },
  { k: "Follow", v: "@umahshakti.yoga", href: CONTACT.instagram },
];

export default function Contact() {
  return (
    // On desktop this section and the footer fill exactly one screen together.
    <section id="contact" data-nav="light" className="sec bg-white fit:h-[calc(100svh-var(--footer-h))] fit:pb-[3vh]">
      <div className="wrap grid h-full grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="flex min-w-0 flex-col gap-8 lg:col-span-6 fit:gap-[5vh]" data-reveal>
          <h2 className="text-[clamp(2.75rem,min(5.6vw,7.4vh),5.75rem)] font-normal leading-[1.04] text-ink">
            Come home <em className="text-gold">to practise</em>
          </h2>

          <dl className="border-t border-line">
            {ROWS.map((r) => (
              <div key={r.k} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 border-b border-line py-[clamp(0.6rem,1.4vh,1rem)]">
                <dt className="meta text-mute">{r.k}</dt>
                <dd>
                  <a
                    href={r.href}
                    target={r.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="tap text-lg leading-snug text-ink transition-colors hover:text-gold"
                  >
                    {/* Bodoni's "+" is a hairline; set it heavier so the country code stays visible. */}
                    {r.v.startsWith("+") ? (
                      <>
                        <span className="font-extrabold">+</span>
                        {r.v.slice(1)}
                      </>
                    ) : (
                      r.v
                    )}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative min-h-[360px] overflow-hidden bg-mist lg:col-span-6 fit:min-h-0" data-reveal>
          <iframe
            title="Map to Umah Shakti Yoga, Sanur"
            src="https://www.google.com/maps?q=Umah+Shakti+Yoga,+Jalan+Danau+Beratan+Gg.+XI+No.14,+Sanur+Kauh,+Denpasar&output=embed"
            className="absolute inset-0 h-full w-full grayscale-[0.85] transition-[filter] duration-700 hover:grayscale-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
