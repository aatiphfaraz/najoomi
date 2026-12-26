const STEPS = [
  { title: "Apni baat chuniye", text: "Jo uljhan hai use chuniye, ya seedha service dekhiye." },
  { title: "Guide aur waqt chuniye", text: "Verified practitioner ke saath apna slot book kijiye." },
  { title: "Sukoon se baat kijiye", text: "Private 1:1 call — sirf aap aur aapke guide." },
];

/** Three-step strip explaining how a consultation is booked. */
export default function HowItWorks() {
  return (
    <section className="container-x pt-16 md:pt-24" aria-label="How it works">
      <ol className="grid border-y border-line-strong md:grid-cols-3">
        {STEPS.map((step, i) => (
          <li
            key={step.title}
            className={`py-8 md:py-11 ${i > 0 ? "border-t border-line-strong md:border-l md:border-t-0 md:pl-10" : ""} ${i < 2 ? "md:pr-10" : ""}`}
          >
            <span className="font-display text-[2.75rem] italic leading-none text-gold-light">0{i + 1}</span>
            <h3 className="mt-2 text-[1.85rem] font-semibold leading-tight text-primary">{step.title}</h3>
            <p className="mt-1.5 text-[0.97rem] leading-relaxed text-mute">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
