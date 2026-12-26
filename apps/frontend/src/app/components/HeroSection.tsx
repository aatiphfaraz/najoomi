import Link from "next/link";
import Image from "next/image";
import Arch, { archPath } from "./ui/Arch";
import ConcernPicker from "./ConcernPicker";
import CalculatorPromo from "./CalculatorPromo";

const GUIDE_AVATARS = ["/practitioners/maliha-naaz.jpg", "/practitioners/dr-anees.jpg", "/practitioners/mufti-saqib.jpg"];

/** Real guides, so the first screen shows there are people behind the site. */
function GuidesChip({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex w-max items-center gap-3.5 whitespace-nowrap rounded-full border border-gold-bright/45 bg-[#092d41]/70 py-2.5 pl-2.5 pr-6 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] backdrop-blur-md ${className}`}
    >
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
  );
}

export default function HeroSection() {
  return (
    <>
      <section className="night under-nav overflow-hidden" aria-label="Najoomi introduction">
        <div className="star-pattern star-pattern-fade" aria-hidden="true" />
        {/* Soft glow: behind the line-art arch on small screens, behind the arch window on large ones */}
        <div
          aria-hidden="true"
          className="absolute -right-56 -top-40 h-[560px] w-[560px] rounded-full lg:right-[4%] lg:top-[2%] lg:h-[660px] lg:w-[660px]"
          style={{ background: "radial-gradient(closest-side, #1c6c95 0%, rgba(21,87,122,0.5) 45%, rgba(11,47,68,0) 100%)" }}
        />

        {/* Phones and tablets: the arch is a quiet line drawing behind the headline, not a picture taking up a screen */}
        <svg
          aria-hidden="true"
          viewBox="-14 -14 328 474"
          className="pointer-events-none absolute -right-[92px] top-[calc(var(--nav-h)+0.5rem)] w-[280px] sm:-right-10 sm:w-[330px] lg:hidden"
          fill="none"
        >
          <path d={archPath(300, 460, 170)} stroke="#d9b676" strokeOpacity="0.34" strokeWidth="1" />
          <path d={archPath(300, 460, 170)} stroke="#d9b676" strokeOpacity="0.16" strokeWidth="1" transform="translate(150 460) scale(0.9 0.93) translate(-150 -460)" />
          {/* crescent and stars inside the arch */}
          <path d="M160,44 a26,26 0 1,0 30,38 a21,21 0 1,1 -30,-38 z" fill="#d9b676" fillOpacity="0.85" />
          <path d="M122,66 l2.2,6.2 6.2,2.2 -6.2,2.2 -2.2,6.2 -2.2,-6.2 -6.2,-2.2 6.2,-2.2 z" fill="#d9b676" fillOpacity="0.7" />
          <path d="M196,118 l1.6,4.6 4.6,1.6 -4.6,1.6 -1.6,4.6 -1.6,-4.6 -4.6,-1.6 4.6,-1.6 z" fill="#d9b676" fillOpacity="0.5" />
          <path d="M150,112 l1.2,3.4 3.4,1.2 -3.4,1.2 -1.2,3.4 -1.2,-3.4 -3.4,-1.2 3.4,-1.2 z" fill="#d9b676" fillOpacity="0.45" />
        </svg>

        <div className="container-x relative grid items-center gap-10 pt-7 pb-36 sm:pt-10 sm:pb-40 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14 lg:pt-8 lg:pb-40 xl:pr-20">
          <div className="max-w-[600px]">
            <div className="eyebrow eyebrow-on-dark max-w-[15rem] leading-relaxed sm:max-w-none">
              Roohani rehnumai <span className="mx-1.5">·</span> Quran &amp; Sunnah ki roshni mein
            </div>
            <h1 className="h-display mt-4 text-[3.1rem] text-[#f6efe0] sm:text-6xl lg:text-[4.4rem]">
              Har sawaal ka
              <br />
              ek <em className="text-gold-bright">roohani</em>
              <br />
              jawaab.
            </h1>
            <p className="mt-5 max-w-[470px] text-[1.02rem] leading-relaxed text-[#b9cbd6] sm:text-[1.1rem]">
              Ilm-e-Ramal, Istikhara, khwab ki tabeer aur Islamic counselling. Bharosemand practitioners se, private mein.
            </p>
            <div className="mt-7 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-7">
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
            <GuidesChip className="mx-auto mt-7 sm:mx-0 lg:hidden" />
          </div>

          {/* Large screens: arch window onto the dawn sky */}
          <div className="relative hidden lg:block">
            <div className="drop-shadow-[0_40px_60px_rgba(0,0,0,0.45)]">
              <Arch src="/art/hero-dawn.jpg" alt="A crescent moon in a dawn sky above a distant dome" priority />
            </div>
            <span aria-hidden="true" className="sparkle absolute -left-16 top-[12%] text-xl text-gold-bright">✦</span>
            <span aria-hidden="true" className="sparkle absolute -right-7 top-[28%] text-sm text-gold-bright" style={{ animationDelay: "1.2s" }}>✦</span>
            <span aria-hidden="true" className="sparkle absolute -left-14 top-[48%] text-xs text-gold-bright" style={{ animationDelay: "2.4s" }}>✧</span>
            <span aria-hidden="true" className="sparkle absolute -right-11 top-[70%] text-lg text-gold-bright" style={{ animationDelay: "3.1s" }}>✧</span>
            <GuidesChip className="absolute bottom-[20%] left-0 -translate-x-[62%]" />
          </div>
        </div>
      </section>

      {/* Concern picker straddles the hero and the page */}
      <div className="container-x relative z-10 -mt-24 lg:-mt-[88px]">
        <ConcernPicker />
        <CalculatorPromo />
      </div>
    </>
  );
}
