import Link from "next/link";
import Image from "next/image";
import Arch from "./ui/Arch";
import ConcernPicker from "./ConcernPicker";

const GUIDE_AVATARS = ["/practitioners/dr-anees.jpg", "/practitioners/mufti-saqib.jpg", "/practitioners/dr-wakeel.jpg"];

export default function HeroSection() {
  return (
    <>
      <section className="night overflow-hidden" aria-label="Najoomi introduction">
        <div className="star-pattern star-pattern-fade" aria-hidden="true" />
        {/* Soft glow behind the arch */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[58%] h-[560px] w-[560px] -translate-x-1/2 rounded-full lg:left-auto lg:right-[2%] lg:top-[6%] lg:h-[820px] lg:w-[820px] lg:translate-x-0"
          style={{ background: "radial-gradient(closest-side, #1c6c95 0%, rgba(21,87,122,0.5) 45%, rgba(11,47,68,0) 100%)" }}
        />

        <div className="container-x relative grid items-center gap-10 pt-10 pb-44 sm:pb-48 lg:grid-cols-[minmax(0,1fr)_452px] lg:gap-16 lg:pt-16 lg:pb-56 xl:pr-16">
          <div className="max-w-[640px]">
            <div className="eyebrow eyebrow-on-dark leading-relaxed">
              Roohani rehnumai <span className="mx-1.5">·</span> Quran &amp; Sunnah ki roshni mein
            </div>
            <h1 className="h-display mt-5 text-[3.35rem] text-[#f6efe0] sm:text-7xl lg:text-[5.5rem]">
              Har sawaal ka
              <br />
              ek <em className="text-gold-bright">roohani</em>
              <br />
              jawaab.
            </h1>
            <p className="mt-6 max-w-[500px] text-[1.05rem] leading-relaxed text-[#b9cbd6] sm:text-[1.2rem]">
              Ilm-e-Ramal, Istikhara, khwab ki tabeer aur Islamic counselling. Bharosemand practitioners se, private mein.
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-5 sm:flex-row sm:items-center sm:gap-7">
              <Link href="/practitioners" className="btn btn-gold">
                Book a Consultation <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/services"
                className="self-center border-b border-gold-light pb-1 text-[0.97rem] font-semibold text-[#f6efe0] transition-colors hover:text-gold-bright"
              >
                Explore all services
              </Link>
            </div>
          </div>

          {/* Arch window */}
          <div className="relative mx-auto w-[272px] sm:w-[340px] lg:w-full">
            <div className="drop-shadow-[0_40px_60px_rgba(0,0,0,0.45)]">
              <Arch src="/art/hero-dawn.jpg" alt="A crescent moon in a dawn sky above a distant dome" priority />
            </div>
            <span aria-hidden="true" className="sparkle absolute -left-10 top-[12%] text-xl text-gold-bright lg:-left-16">✦</span>
            <span aria-hidden="true" className="sparkle absolute -right-7 top-[28%] text-sm text-gold-bright" style={{ animationDelay: "1.2s" }}>✦</span>
            <span aria-hidden="true" className="sparkle absolute -left-14 top-[48%] hidden text-xs text-gold-bright lg:block" style={{ animationDelay: "2.4s" }}>✧</span>
            <span aria-hidden="true" className="sparkle absolute -right-11 top-[70%] text-lg text-gold-bright" style={{ animationDelay: "3.1s" }}>✧</span>

            {/* Real guides, so the first screen shows there are people behind the site */}
            <div className="absolute -bottom-6 left-1/2 flex w-max -translate-x-1/2 items-center gap-3.5 whitespace-nowrap rounded-full border border-gold-bright/45 bg-[#092d41]/70 py-2.5 pl-2.5 pr-6 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] backdrop-blur-md lg:bottom-[22%] lg:left-0 lg:-translate-x-[58%]">
              <div className="flex shrink-0">
                {GUIDE_AVATARS.map((src, i) => (
                  <Image
                    key={src}
                    src={src}
                    alt=""
                    width={84}
                    height={84}
                    className={`h-[42px] w-[42px] shrink-0 rounded-full border-2 border-gold-bright object-cover ${i > 0 ? "-ml-3" : ""}`}
                  />
                ))}
              </div>
              <div className="text-[13px] leading-snug text-[#cfdde5]">
                <b className="block text-[14.5px] font-semibold text-white">Verified guides</b>
                Najoomis &amp; therapists
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Concern picker straddles the hero and the page */}
      <div className="container-x relative z-10 -mt-28 sm:-mt-28 lg:-mt-[104px]">
        <ConcernPicker />
      </div>
    </>
  );
}
