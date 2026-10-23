import Image from "next/image";
import { TRAINERS, waLink } from "@/lib/data";
import Pausable from "@/components/Pausable";

const LEARN = [
  "Asana, alignment & anatomy",
  "Sequencing your own classes",
  "Yoga Sutras & the Eight Limbs",
  "Balinese purification & offerings",
];

const COLS = [
  { dur: "52s", reverse: false, imgs: ["umah-shakti-yoga-teacher-training-1.jpg", "umah-shakti-yoga-teacher-training-6.jpg", "umah-shakti-yoga-teacher-training-4.jpg"] },
  { dur: "64s", reverse: true, imgs: ["umah-shakti-yoga-teacher-training-5.jpg", "umah-shakti-yoga-teacher-training-banner.jpg", "umah-shakti-yoga-teacher-training-3.jpg"] },
  { dur: "58s", reverse: false, imgs: ["umah-shakti-yoga-teacher-training-7.jpg", "yoga-umah-shakti-inversions.jpg", "photo-1529485726363-95c8d62f656f.jpg"] },
];

const RATIO = ["aspect-[3/4]", "aspect-[4/3]", "aspect-[4/5]"];

export default function Training() {
  return (
    <section id="training" data-nav="dark" className="sec overflow-hidden bg-night text-white fit:h-svh">
      <div className="wrap grid h-full gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="flex flex-col justify-center lg:col-span-5" data-reveal>
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-white p-1">
              <Image src="/images/rys-200.png" alt="Yoga Alliance Registered Yoga School RYS 200" width={58} height={58} />
            </div>
            <p className="text-sm leading-snug text-white/75">
              Accredited by Yoga Alliance
              <br />
              to the Elevated RYS 200 standard
            </p>
          </div>

          <h2 className="mt-[3vh] text-[clamp(2.6rem,min(5vw,8vh),5rem)] font-normal leading-[1.04]">
            200 Hour <em className="text-gold">Teacher Training</em>
          </h2>
          <p className="mt-4 max-w-md text-lg leading-snug text-white/75">
            Hatha and mindfulness, rooted in Balinese spirituality. Learn by doing, in a sacred family shala.
          </p>

          <ul className="mt-[3vh] grid border-t border-white/10 sm:grid-cols-2">
            {LEARN.map((l, i) => (
              <li
                key={l}
                className={`flex items-center gap-3 border-b border-white/10 py-3 leading-snug ${i % 2 === 0 ? "sm:pr-4" : "sm:border-l sm:pl-4"}`}
              >
                <Image src="/images/mandala.svg" alt="" width={16} height={16} className="shrink-0" />
                {l}
              </li>
            ))}
          </ul>

          <div className="mt-[3vh] flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="flex -space-x-3">
              {TRAINERS.map((t) => (
                <div key={t.name} className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-night">
                  <Image src={`/images/${t.img}`} alt={t.name} fill sizes="48px" className="object-cover" />
                </div>
              ))}
            </div>
            <p className="text-sm leading-snug text-white/75">
              Led by <span className="text-white">Manohara</span> (E-RYT 500),
              <br />
              <span className="text-white">Dindha Lee</span> (RYT 200) &amp; <span className="text-white">Tjok Mirah</span>
            </p>
          </div>

          <a
            href={waLink("Hi Umah Shakti! I'd like to know the next 200hr Teacher Training dates.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold mt-[3.5vh] self-start"
          >
            Ask for the next intake
          </a>
        </div>

        {/* Mosaic: three columns drifting endlessly, edges faded into the night */}
        <Pausable label="photos" className="relative h-[70vh] lg:col-span-7 lg:h-auto lg:min-h-[560px] fit:min-h-0">
        <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(180deg,transparent,#000_10%,#000_90%,transparent)]">
          <div className="absolute inset-0 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {COLS.map((c, ci) => (
              <div key={ci} className={`overflow-hidden ${ci === 2 ? "hidden sm:block" : ""}`}>
                <div
                  className={`marquee-y flex flex-col ${c.reverse ? "reverse" : ""}`}
                  style={{ "--dur": c.dur } as React.CSSProperties}
                >
                  {[...c.imgs, ...c.imgs].map((img, i) => (
                    <div key={i} className={`relative mb-3 shrink-0 overflow-hidden ${RATIO[(i + ci) % 3]}`}>
                      <Image
                        src={`/images/${img}`}
                        alt={i < c.imgs.length ? "Teacher training life at Umah Shakti" : ""}
                        fill
                        sizes="(min-width:1024px) 20vw, 45vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        </Pausable>
      </div>
    </section>
  );
}
