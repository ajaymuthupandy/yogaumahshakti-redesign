import Image from "next/image";
import { TEACHERS } from "@/lib/data";

const FACTS = [
  { k: "12", v: "Weekly classes" },
  { k: "RYS 200", v: "Yoga Alliance school" },
  { k: "Local", v: "Balinese teachers" },
];

export default function Story() {
  return (
    <section id="story" data-nav="light" className="sec overflow-hidden bg-white fit:h-svh">
      <div className="wrap flex h-full flex-col gap-12 fit:gap-[4.5vh]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 fit:min-h-0 fit:flex-1">
          {/* Photo with the original site's offset grey panel */}
          <div className="relative h-[68vw] max-h-[520px] lg:col-span-7 fit:h-auto fit:max-h-none" data-reveal>
            <div className="absolute bottom-0 left-8 right-0 top-8 bg-mist md:left-12 md:top-12" />
            <div className="absolute bottom-6 left-0 right-6 top-0 overflow-hidden md:bottom-10 md:right-10">
              <div data-parallax className="absolute -inset-y-[8%] inset-x-0">
                <Image
                  src="/images/cropped-allfriends-umah-shakti.jpg"
                  alt="Friends of Umah Shakti lying in a circle, laughing"
                  fill
                  sizes="(min-width:1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5" data-reveal>
            <h2 className="text-[clamp(2.75rem,min(5.2vw,8.5vh),5rem)] font-normal leading-[1.04] text-ink">
              Our <em className="text-gold">Story</em>
            </h2>
            <p className="mt-5 text-xl leading-snug text-ink/80 md:text-[1.4rem]">Embrace the beauty of serving others.</p>
            <p className="mt-3 max-w-md">
              A space for everyone to begin their yoga journey through asana, meditation and self-healing — and to meet the
              beauty of Balinese tradition, in a home of lush garden and gentle energy.
            </p>
            <dl className="mt-6 grid border-t border-line sm:grid-cols-3">
              {FACTS.map((f) => (
                <div key={f.v} className="flex items-baseline justify-between gap-4 border-b border-line py-3 sm:block sm:border-b-0 sm:border-r sm:py-4 sm:pr-3 sm:last:border-r-0 sm:[&:not(:first-child)]:pl-4">
                  <dt className="text-[clamp(1.5rem,2.4vw,2.1rem)] leading-none text-gold">{f.k}</dt>
                  <dd className="text-sm leading-tight text-mute sm:mt-2">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Teachers: one row, opened by a title cell */}
        <div
          className="no-scrollbar -mx-5 flex shrink-0 snap-x scroll-px-5 gap-4 overflow-x-auto px-5 md:-mx-10 md:scroll-px-10 md:px-10 lg:mx-0 lg:grid lg:grid-cols-8 lg:overflow-visible lg:px-0"
          data-stagger
        >
          <div className="flex w-[40vw] shrink-0 flex-col justify-between border-t border-gold pt-4 sm:w-[28vw] md:w-[20vw] lg:w-auto">
            <h3 className="text-[clamp(1.75rem,2.4vw,2.4rem)] font-normal leading-none text-ink">
              The <em className="text-gold">teachers</em>
            </h3>
            <p className="mt-4 text-sm leading-snug text-mute">Most grew up here, on the island of the gods.</p>
          </div>
          {TEACHERS.map((t) => (
            <figure key={t.name} className="group w-[40vw] shrink-0 snap-start sm:w-[28vw] md:w-[20vw] lg:w-auto">
              <div className="relative aspect-[4/5] overflow-hidden bg-mist fit:aspect-square">
                <Image
                  src={`/images/${t.img}`}
                  alt={`${t.name}, ${t.role} teacher at Umah Shakti`}
                  fill
                  sizes="(min-width:1024px) 12vw, 40vw"
                  className="object-cover object-top grayscale transition-[filter,transform] duration-700 ease-silk group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <figcaption className="mt-2.5">
                <p className="leading-tight text-ink">{t.name}</p>
                <p className="text-sm italic text-gold">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
