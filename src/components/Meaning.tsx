import Image from "next/image";

const PAIR = [
  { word: "Umah", lang: "Balinese", text: "A home where a family gathers and cares for one another." },
  { word: "Shakti", lang: "Yoga philosophy", text: "The energy that always moves — the energy that creates change." },
];

export default function Meaning() {
  return (
    <section data-nav="dark" className="relative overflow-hidden bg-night text-white">
      <div className="absolute inset-0 overflow-hidden">
        <div data-parallax className="absolute -inset-y-[12%] inset-x-0">
          <Image
            src="/images/penglipuran-1.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>
      <div className="absolute inset-0 bg-black/72" />

      <div className="over-photo wrap relative py-20 md:py-28">
        <div className="grid md:grid-cols-2">
          {PAIR.map((p, i) => (
            <div
              key={p.word}
              data-reveal
              className={`py-8 md:py-4 ${i === 0 ? "border-b border-white/15 md:border-b-0 md:border-r md:pr-14" : "md:pl-14"}`}
            >
              <h2 className={`text-[clamp(4rem,10vw,9rem)] font-normal leading-[1.04] text-gold ${i === 1 ? "italic" : ""}`}>
                {p.word}
              </h2>
              <p className="meta mt-5 text-white/80">{p.lang}</p>
              <p className="mt-3 max-w-sm text-xl leading-snug text-white/90 md:text-2xl">{p.text}</p>
            </div>
          ))}
        </div>
        <p data-reveal className="mt-12 max-w-3xl text-[clamp(1.35rem,2.4vw,2rem)] leading-snug md:mt-16">
          Together, a home for yogis to <em className="text-gold-soft">change their lives</em> through the practice of yoga.
        </p>
      </div>
    </section>
  );
}
