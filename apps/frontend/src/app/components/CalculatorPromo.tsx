import Link from "next/link";

const ENTRIES = [
  {
    href: "/tools/ilm-ul-adad-calculator",
    icon: "/art/icons/ilm-e-adad.jpg",
    label: "Free tool",
    title: "Ilm ul Adad Calculator",
    detail: "by name and date of birth",
    cta: "Try the calculator",
  },
  {
    href: "/resources/duas",
    icon: "/art/icons/personalised-dua-and-quranic-healing.jpg",
    label: "New",
    title: "Duas for Every Need",
    detail: "Arabic, meaning and source",
    cta: "Browse duas",
  },
];

/** One-line entry points placed high on the home page, so phone users find the calculator and the duas without the menu. */
export default function CalculatorPromo() {
  return (
    <div className="mt-3 grid gap-2.5 md:mt-4 md:grid-cols-2 md:gap-4">
      {ENTRIES.map((entry) => (
        <Link key={entry.href} href={entry.href} className="card card-hover group flex items-center gap-4 px-4 py-3 sm:px-5">
          <span
            aria-hidden="true"
            className="medallion h-11 w-11 !shadow-[0_0_0_3px_var(--color-paper),0_0_0_4px_var(--color-gold-light)]"
            style={{ backgroundImage: `url(${entry.icon})` }}
          />
          <span className="min-w-0 flex-1">
            <span className="eyebrow block !text-[0.65rem] !tracking-[0.22em]">{entry.label}</span>
            <span className="block font-display text-[1.2rem] font-semibold leading-tight text-primary sm:text-[1.3rem]">
              {entry.title}
              <span className="hidden font-sans text-[0.86rem] font-normal text-mute xl:inline"> · {entry.detail}</span>
            </span>
          </span>
          <span className="shrink-0 whitespace-nowrap text-sm font-bold text-primary transition-colors group-hover:text-gold-deep">
            <span className="hidden lg:inline">{entry.cta} </span>→
          </span>
        </Link>
      ))}
    </div>
  );
}
