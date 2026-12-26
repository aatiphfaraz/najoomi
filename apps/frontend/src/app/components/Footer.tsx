import { FaEnvelope, FaPhoneAlt, FaClock } from "react-icons/fa";
import { CONTACT_DETAILS } from "../constants/contact";
import Image from "next/image";
import Link from "next/link";

const linkClass = "text-[#b9cbd6] hover:text-gold-bright transition-colors";

export default function Footer() {
  return (
    <footer className="night overflow-hidden">
      <div className="star-pattern !opacity-[0.05]" aria-hidden="true" />
      <div className="container-x relative pt-14 md:pt-20 pb-8">
        {/* Closing call to action */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between pb-12 md:pb-14 border-b border-gold-light/25">
          <p className="h-display text-white text-4xl sm:text-5xl md:text-[3.4rem]">
            Sukoon ki taraf, <em className="text-gold-bright">ek qadam.</em>
          </p>
          <Link href="/practitioners" className="btn btn-gold self-start md:self-auto">
            Book a Consultation <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-12 md:grid-cols-[1.6fr_1fr_1fr_1.2fr] md:gap-14 text-[0.92rem]">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5" aria-label="Najoomi Home">
              <Image width={72} height={72} src="/najoomi-logo.png" alt="Najoomi logo" className="h-9 w-9" />
              <span className="font-display text-[1.7rem] font-semibold leading-none text-white">Najoomi</span>
            </Link>
            <p className="mt-4 max-w-xs leading-relaxed text-[#b9cbd6]">
              Empowering the Muslim community with authentic, spiritually enriching guidance rooted in the timeless wisdom of Islam
            </p>
          </div>

          <div>
            <div className="eyebrow eyebrow-on-dark mb-4">Explore</div>
            <ul className="space-y-2.5">
              <li><Link href="/services" className={linkClass}>Services</Link></li>
              <li><Link href="/practitioners" className={linkClass}>Practitioners</Link></li>
              <li><Link href="/tools/ilm-ul-adad-calculator" className={linkClass}>Adad Calculator</Link></li>
              <li><Link href="/resources" className={linkClass}>Resources</Link></li>
              <li><Link href="/about" className={linkClass}>About Us</Link></li>
              <li><Link href="/contact" className={linkClass}>Contact</Link></li>
            </ul>
          </div>

          <div>
            <div className="eyebrow eyebrow-on-dark mb-4">Services</div>
            <ul className="space-y-2.5">
              <li><Link href="/services/islamic-dream-interpretation" className={linkClass}>Dream Interpretation</Link></li>
              <li><Link href="/services/spiritual-guidance" className={linkClass}>Spiritual Counseling</Link></li>
              <li><Link href="/services/ruqyah-and-spiritual-cleansing" className={linkClass}>Ruqyah &amp; Cleansing</Link></li>
              <li><Link href="/services/istikhara-guidance" className={linkClass}>Istikhara Guidance</Link></li>
              <li><Link href="/services" className={linkClass}>More Services</Link></li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <div className="eyebrow eyebrow-on-dark mb-4">Contact</div>
            <ul className="space-y-3 text-[#b9cbd6]">
              {CONTACT_DETAILS.filter((d: { type: string }) => ["Email", "Phone", "Hours"].includes(d.type)).map(
                (detail: { type: string; icon: string; value: string[] }) => {
                  let Icon;
                  if (detail.icon === "email") Icon = FaEnvelope;
                  else if (detail.icon === "phone") Icon = FaPhoneAlt;
                  else if (detail.icon === "hours") Icon = FaClock;
                  else return null;
                  return detail.value.map((v: string, i: number) => (
                    <li className="flex items-start gap-3" key={detail.type + i}>
                      <Icon className="mt-1 shrink-0 text-gold-light" /> <span className="break-words min-w-0">{v}</span>
                    </li>
                  ));
                }
              )}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-gold-light/20 pt-6 text-xs text-[#9fb6c3] md:flex-row">
          <div>
            © {new Date().getFullYear()} <span className="font-semibold text-white">Najoomi.in</span>. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-gold-bright transition-colors">Privacy Policy</Link>
            <span className="text-gold-light/60">|</span>
            <Link href="/terms-of-service" className="hover:text-gold-bright transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
