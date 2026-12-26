import Link from "next/link";

/** One-line entry point to the Ilm ul Adad calculator, placed high on the home page so phone users can find it. */
export default function CalculatorPromo() {
  return (
    <Link
      href="/tools/ilm-ul-adad-calculator"
      className="card card-hover group mt-3 flex items-center gap-4 px-4 py-3 sm:px-6 md:mt-4"
    >
      <span
        aria-hidden="true"
        className="medallion h-11 w-11 !shadow-[0_0_0_3px_var(--color-paper),0_0_0_4px_var(--color-gold-light)]"
        style={{ backgroundImage: "url(/art/icons/ilm-e-adad.jpg)" }}
      />
      <span className="min-w-0 flex-1">
        <span className="eyebrow block !text-[0.65rem] !tracking-[0.22em]">Free tool</span>
        <span className="block font-display text-[1.2rem] font-semibold leading-tight text-primary sm:text-[1.35rem]">
          Ilm ul Adad Calculator
          <span className="hidden font-sans text-[0.9rem] font-normal text-mute sm:inline"> · by name and date of birth</span>
        </span>
      </span>
      <span className="shrink-0 whitespace-nowrap text-sm font-bold text-primary transition-colors group-hover:text-gold-deep">
        <span className="hidden sm:inline">Try the calculator </span>→
      </span>
    </Link>
  );
}
