import Image from "next/image";
import { waLink } from "@/lib/data";

const INCLUDES = ["Meditation", "Breathing & pranayama", "Asana exploration", "Relaxation & healing"];

export default function Private() {
  return (
    <section id="private" data-nav="mist" className="sec bg-mist fit:h-svh">
      <div className="wrap flex h-full flex-col">
        <div className="grid gap-6 md:grid-cols-12 md:items-end" data-reveal>
          <h2 className="text-[clamp(2.75rem,min(5vw,9vh),5rem)] font-normal leading-[1.04] text-ink md:col-span-8">
            Private yoga <em className="text-gold">&amp; healing</em>
          </h2>
          <p className="text-lg leading-snug md:col-span-4 md:text-right">
            Designed around your body and your goals — at our shala or your villa.
          </p>
        </div>

        <div
          className="mt-8 grid auto-rows-[minmax(240px,auto)] gap-3 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[repeat(2,minmax(220px,1fr))] fit:mt-[4vh] fit:min-h-0 fit:flex-1"
          data-stagger
        >
          {/* Hero tile */}
          <article className="surface-dark group relative overflow-hidden bg-night text-white md:col-span-2 md:row-span-2">
            <Image
              src="/images/4.jpg"
              alt="Private yoga session on the garden lawn"
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1.6s] ease-silk group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05)_30%,rgba(10,8,5,0.85))]" />
            <div className="over-photo relative flex h-full min-h-[440px] flex-col justify-end p-6 md:p-10 lg:min-h-0">
              <h3 className="text-[clamp(2.25rem,3.6vw,3.5rem)] font-normal leading-none">Private Yoga</h3>
              <p className="mt-3 text-white/90">90 minutes · 2 to 10 guests · book 48 hours ahead</p>
              <div className="mt-6 flex flex-wrap items-end justify-between gap-5">
                <p className="leading-none">
                  <span className="meta text-white/80">From</span>
                  <span className="tnum mt-2 block text-4xl text-gold md:text-5xl">IDR 600.000</span>
                </p>
                <a
                  href={waLink("Hi Umah Shakti! I'd like to arrange a private yoga class.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-line text-white"
                >
                  Arrange a private
                </a>
              </div>
            </div>
          </article>

          <Treatment
            img="healingbreath-shakti1.jpg"
            title="Healing Breath & Trauma Release"
            price="888.888"
            msg="Hi Umah Shakti! I'd like to book Healing Breath and Trauma Release."
          />
          <Treatment
            img="acupressure-wooden-umah-shakti.jpg"
            title="Acupressure Therapy"
            price="150.000"
            msg="Hi Umah Shakti! I'd like to book Acupressure therapy."
          />

          {/* Includes */}
          <article className="flex flex-col justify-center bg-white p-6 md:p-8">
            <h3 className="text-2xl font-normal leading-tight text-ink">Every private session</h3>
            <ul className="mt-5 space-y-3 text-[1.05rem] text-ink/80">
              {INCLUDES.map((x) => (
                <li key={x} className="flex items-center gap-3">
                  <span className="h-px w-5 bg-gold" />
                  {x}
                </li>
              ))}
            </ul>
          </article>

          {/* Group CTA */}
          <a
            href={waLink("Hi Umah Shakti! We're a group and would like to arrange a private session.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col justify-between overflow-hidden bg-gold p-6 text-ink md:p-8"
          >
            <Image
              src="/images/mandala.svg"
              alt=""
              width={260}
              height={260}
              className="spin-slow pointer-events-none absolute -bottom-20 -right-20 brightness-0 invert opacity-20"
            />
            <p className="relative text-[1.9rem] leading-[1.05]">Bring your friends — groups and events welcome.</p>
            <span className="relative meta flex items-center gap-3">
              Plan it with us
              <span className="transition-transform duration-500 group-hover:translate-x-2">→</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Treatment({ img, title, price, msg }: { img: string; title: string; price: string; msg: string }) {
  return (
    <a
      href={waLink(msg)}
      target="_blank"
      rel="noopener noreferrer"
      className="surface-dark over-photo group relative flex flex-col justify-end overflow-hidden bg-night p-6 text-white"
    >
      <Image
        src={`/images/${img}`}
        alt={title}
        fill
        sizes="(min-width:1024px) 25vw, 50vw"
        className="object-cover transition-transform duration-[1.4s] ease-silk group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_25%,rgba(10,8,5,0.85))]" />
      <h3 className="relative text-2xl font-normal leading-tight">{title}</h3>
      <p className="tnum relative mt-2 text-gold">IDR {price}</p>
    </a>
  );
}
