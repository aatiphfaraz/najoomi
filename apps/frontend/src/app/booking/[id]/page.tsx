"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import PaymentModal from "./PaymentModal";
import { Practitioner } from "../../constants/practitioners";

import Button from "@/app/components/ui/Button";
import PractitionerStandardsGrid from "@/app/components/PractitionerStandardsGrid";
import PageHero from "@/app/components/ui/PageHero";
import { Stars } from "@/app/components/PractitionerCard";
import Link from "next/link";
import Clarity from '@microsoft/clarity';
import { trackMetaEvent } from "../../lib/meta-pixel";

// Shared look of the booking panel. Scrolls inside itself if the window is shorter than the panel.
const bookingPanelClass =
  "card p-5 sm:p-7 lg:sticky lg:top-[88px] lg:max-h-[calc(100dvh-104px)] lg:overflow-y-auto";

// Practitioner descriptions are stored as rich text with their own inline colours, italics and
// highlights. Keep their structure and emphasis, but pull them back to the site palette.
const richTextClass =
  "prose-najoomi break-words [&_img]:h-auto [&_img]:max-w-full " +
  "[&_:is(span,p,div,font,li,em,i,b,u)]:!bg-transparent [&_:is(span,p,div,font,li,em,i,b,u)]:!text-inherit " +
  "[&_:is(span,p,div)]:!not-italic [&_.text-brand-gold]:!text-gold-deep";


// @ts-expect-error Ignore type for Next.js dynamic route props
export default function BookingPage(props) {
  type Params = { id: string };
  const params = React.use<Params>(props.params);
  const { id } = params;

  const [practitioner, setPractitioner] = useState<Practitioner | null>(null);
  const [loadingPractitioner, setLoadingPractitioner] = useState(true);

  React.useEffect(() => {
    let isMounted = true;
    setLoadingPractitioner(true);
    setLoading(true);

    const practitionerPromise = fetch('/api/practitioners')
      .then(res => res.json())
      .then(data => {
        if (isMounted && data.practitioners) {
          const found = data.practitioners.find((p: Practitioner) => p._id === id);
          setPractitioner(found || null);
          
          // Track ViewContent for practitioner page
          if (found) {
            trackMetaEvent('ViewContent', {
              content_name: found.name,
              content_ids: [found._id],
              content_type: 'practitioner',
              content_category: found.category || 'Spiritual Guidance',
            });
          }
          
          return found;
        } else {
          if (isMounted) setPractitioner(null);
          return null;
        }
      })
      .catch(() => {
        if (isMounted) setPractitioner(null);
        return null;
      })
      .finally(() => {
        if (isMounted) setLoadingPractitioner(false);
      });

    const availabilityPromise = fetch(`/api/practitioners/availability?userId=${encodeURIComponent(id || '')}`)
      .then(res => res.json())
      .then(data => {
        if (isMounted) {
          if (data.error || !data.slots) throw new Error(data.error || 'No availability data');
          const slotDates = Object.keys(data.slots);
          setDays(slotDates.map((d, i) => ({ date: d, active: i === 0 })));
          setSlots(data.slots);
        }
      })
      .catch((err: unknown) => {
        if (isMounted) {
          setDays([]);
          setSlots({});
          if (err instanceof Error) {
            console.error(err.message);
          } else {
            console.error(err);
          }
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    Promise.all([practitionerPromise, availabilityPromise]);

    return () => { isMounted = false; };
  }, [id]);

  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedTime, setSelectedTime] = useState(0);
  
  // Calendly API integration
  // Mock 5 days starting from today
  const [days, setDays] = useState<{ date: string; active: boolean }[]>([]);
  const [slots, setSlots] = useState<Record<string, { start: string; end: string }[]>>({});

  // Declared after `days` and `slots`: the dependency array below reads them during render.
  // Track when a time slot is selected
  useEffect(() => {
    if (selectedDay >= 0 && selectedTime >= 0 && days[selectedDay] && slots[days[selectedDay]?.date]) {
      const selectedSlot = slots[days[selectedDay].date][selectedTime];
      if (selectedSlot && practitioner) {
        trackMetaEvent('Schedule', {
          content_name: `${practitioner.name} - ${days[selectedDay].date} ${selectedSlot.start}`,
          content_ids: [practitioner._id],
          content_type: 'booking_slot',
        });
      }
    }
  }, [selectedDay, selectedTime, days, slots, practitioner]);
  const [loading, setLoading] = useState(true);
  // Payment Modal Form State
  const [showPaymentForm, setShowPaymentForm] = useState(false);


  if (!practitioner && !loadingPractitioner) {
    return (
      <main>
        <PageHero
          title="Practitioner not found"
          crumbs={[{ name: "Home", path: "/" }, { name: "Practitioners", path: "/practitioners" }, { name: "Not found" }]}
        />
        <section className="container-x section-y">
          <div className="card mx-auto max-w-xl px-6 py-10 text-center sm:px-10 sm:py-12">
            {/* Crescent and star, line art */}
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-6 text-gold" aria-hidden="true">
              <path d="M30 37.5A15 15 0 1 1 30 10.5a12.5 12.5 0 1 0 0 27z" />
              <path d="M36 17l1.3 3.2 3.2 1.3-3.2 1.3L36 26l-1.3-3.2-3.2-1.3 3.2-1.3L36 17z" />
            </svg>
            <p className="lead">We could not find the practitioner you were looking for.<br />Please check the link or return to the previous page.</p>
            <div className="mt-7 flex justify-center">
              <Link href="/services" className="btn btn-blue">View All Services</Link>
            </div>
          </div>
        </section>
      </main>
    );
  }


  const session = {
    practitioner: {
      name: practitioner?.name,
      image: practitioner?.image,
      rating: practitioner?.rating,
    },
    title: practitioner?.title,
    originalPrice: practitioner?.price !== practitioner?.discountPrice ? practitioner?.price : undefined,
    price: practitioner?.discountPrice || practitioner?.price,
    duration: practitioner?.duration,
    description: practitioner?.description,
    reviews: practitioner?.reviews,
    specialties: practitioner?.specialties,
  };


  // Get times for selected day
  const selectedDayDate = days[selectedDay]?.date;
  // --- MOCK DYNAMIC TIME SLOTS FOR NEXT 5 SLOTS WITH 10-MINUTE INCREMENT ---
  // Current local time: 2025-05-26T02:02:44+05:30
  // function getNextRoundedTime(date: Date, intervalMinutes: number = 10) {
  //   const ms = 1000 * 60 * intervalMinutes;
  //   return new Date(Math.ceil(date.getTime() / ms) * ms);
  // }
  // function pad(n: number) { return n.toString().padStart(2, '0'); }
  // function formatTime12(date: Date) {
  //   let hours = date.getHours();
  //   const minutes = date.getMinutes();
  //   const ampm = hours >= 12 ? 'PM' : 'AM';
  //   hours = hours % 12;
  //   if (hours === 0) hours = 12;
  //   return `${hours}:${pad(minutes)} ${ampm}`;
  // }
  // // Generate time slots for the next 20 slots with 15-minute increments
  // const now = new Date();
  // const slotsCount = 20;
  // const slotDuration = 15; // minutes
  // const times = Array.from({ length: slotsCount }).map((_, i) => {
  //   const start = new Date(getNextRoundedTime(now, 15).getTime() + i * slotDuration * 60000);
  //   const end = new Date(start.getTime() + slotDuration * 60000);
  //   return `${formatTime12(start)} - ${formatTime12(end)}`;
  // });

  // const mockDays = () => {
  //   const daysArr = [];
  //   const today = new Date();
  //   for (let i = 0; i < 5; i++) {
  //     const d = new Date(today);
  //     d.setDate(today.getDate() + i);
  //     const dd = d.getDate().toString().padStart(2, '0');
  //     const mm = (d.getMonth() + 1).toString().padStart(2, '0');
  //     const yyyy = d.getFullYear();
  //     daysArr.push({ date: `${dd}/${mm}/${yyyy}`, active: i === 0 });
  //   }
  //   return daysArr;
  // }
  // --- END MOCK DYNAMIC TIME SLOTS ---


  const times = selectedDayDate && slots[selectedDayDate]
    ? slots[selectedDayDate].map(slot => `${slot.start} - ${slot.end}`)
    : [];


  // Fee, original fee and session length. Shown at the top of the booking panel in both of its states.
  const priceSummary = loadingPractitioner ? (
    <div className="flex items-end justify-between gap-4 border-b border-line pb-5" aria-hidden="true">
      <div>
        <div className="h-3 w-20 animate-pulse rounded bg-sand" />
        <div className="mt-3 h-8 w-28 animate-pulse rounded bg-sand" />
      </div>
      <div className="h-4 w-16 animate-pulse rounded bg-sand" />
    </div>
  ) : (
    <div className="flex items-end justify-between gap-4 border-b border-line pb-5">
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-mute">Session fee</div>
        <div className="mt-1.5 flex items-baseline gap-2.5">
          <span className="font-display text-[2.2rem] font-semibold leading-none text-primary">₹{session.price}</span>
          {session.originalPrice && (
            <span className="text-sm text-mute line-through">₹{session.originalPrice}</span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 pb-0.5 text-sm text-mute">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gold" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
        <span>{session.duration} mins</span>
      </div>
    </div>
  );

  return (
    <main>
      {/* Practitioner introduction */}
      <header className="night under-nav overflow-hidden">
        <div className="star-pattern star-pattern-fade" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full opacity-60"
          style={{ background: "radial-gradient(closest-side, #1c6c95, rgba(21,87,122,0))" }}
        />
        <div className="container-x relative py-10 md:py-16">
          <nav aria-label="Breadcrumb" className="mb-7 text-[13px] text-[#9fb6c3] md:mb-9">
            <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:justify-start">
              <li>
                <Link href="/" className="transition-colors hover:text-white">Home</Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gold-light">/</span>
                <Link href="/practitioners" className="transition-colors hover:text-white">Practitioners</Link>
              </li>
              {!loadingPractitioner && (
                <li className="flex items-center gap-2">
                  <span className="text-gold-light">/</span>
                  <span className="text-[#d6e3ea]" aria-current="page">{session.practitioner.name}</span>
                </li>
              )}
            </ol>
          </nav>
          {loadingPractitioner ? (
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-9" aria-hidden="true">
              <div className="h-[124px] w-[124px] flex-none animate-pulse rounded-full bg-white/10 sm:h-[156px] sm:w-[156px]" />
              <div className="flex w-full flex-col items-center gap-4 sm:items-start">
                <div className="h-3 w-40 animate-pulse rounded bg-white/10" />
                <div className="h-11 w-64 max-w-full animate-pulse rounded bg-white/10" />
                <div className="h-4 w-28 animate-pulse rounded bg-white/10" />
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <span key={i} className="h-7 w-20 animate-pulse rounded-full bg-white/10">
                      &nbsp;
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:gap-9 sm:text-left">
              <span className="block h-[124px] w-[124px] flex-none rounded-full border border-gold-light p-[5px] sm:h-[156px] sm:w-[156px] sm:p-[6px]">
                <Image
                  src={session?.practitioner?.image || ""}
                  alt={session?.practitioner?.name || ""}
                  width={312}
                  height={312}
                  className="h-full w-full rounded-full bg-night-800 object-cover"
                />
              </span>
              <div className="min-w-0">
                <div className="eyebrow eyebrow-on-dark">
                  {session.title}
                  {practitioner?.experience && (
                    <span title="Years of Experience"> · {practitioner.experience}+ years</span>
                  )}
                </div>
                <h1 className="h-display mt-3 text-[2.5rem] text-white sm:text-5xl md:text-6xl">{session.practitioner.name}</h1>
                <div className="mt-4 flex items-center justify-center gap-2.5 sm:justify-start">
                  <Stars rating={session.practitioner.rating || 0} className="h-4 w-4" />
                  <span className="text-sm font-semibold text-[#d6e3ea]">{session.practitioner.rating}/5</span>
                </div>

                {/* Specialties Section */}
                {session.specialties && session.specialties.length > 0 && (
                  <div className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
                    {session.specialties.map((spec: string, idx: number) => (
                      <span key={idx} className="chip border border-white/15 bg-white/10 text-[#e6eef2]">
                        {spec}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="container-x grid gap-12 py-8 md:py-16 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-x-14">
        {/* Booking panel: directly under the header on mobile, sticky right column on desktop */}
        <aside aria-label="Book a session" className="lg:col-start-2 lg:row-start-1">
          {/* No Available Slots State */}
          {days.length === 0 && !loading ? (
            <div className={bookingPanelClass}>
              {priceSummary}
              <div className="flex min-h-[260px] flex-col items-center justify-center py-8 text-center">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="mb-5 text-gold" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M8 3v4M16 3v4M3 10h18" />
                </svg>
                <h2 className="mb-2 text-2xl font-semibold text-primary">No Available Slots</h2>
                <div className="mb-5 max-w-xs text-[0.97rem] leading-relaxed text-mute">There are currently no available slots for this practitioner. Please try another practitioner or check back later.</div>
                <Link href="/practitioners" className="btn btn-outline">Browse Practitioners</Link>
              </div>
            </div>
          ) : (
            <>
              <div className={bookingPanelClass}>
                {priceSummary}
                <h2 className="mt-5 text-[1.75rem] font-semibold leading-tight text-primary">When should we meet?</h2>
                <div className="mt-5">
                  <div className="field-label">Select a date</div>
                  <div className="-mx-1 max-h-[7.75rem] overflow-y-auto p-1">
                    <div className="grid grid-cols-3 gap-2">
                      {loading
                        ? Array.from({ length: 3 }).map((_, i) => (
                          <div key={i} className="h-[52px] w-full animate-pulse rounded-xl bg-sand" />
                        ))
                        : days.map((d, i) => {
                          const [dd, mm, yyyy] = d.date.split('/');
                          const jsDate = new Date(`${yyyy}-${mm}-${dd}`);
                          const weekday = jsDate.toLocaleDateString('en-US', { weekday: 'short' });
                          const dayNum = jsDate.getDate();
                          const month = jsDate.toLocaleDateString('en-US', { month: 'short' });
                          return (
                            <button
                              key={d.date}
                              onClick={() => setSelectedDay(i)}
                              aria-pressed={selectedDay === i}
                              className={`flex min-h-[52px] cursor-pointer flex-col items-center justify-center rounded-xl border px-2 py-1.5 text-sm font-semibold leading-tight transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright ${selectedDay === i ? 'border-primary bg-primary text-white' : 'border-line-strong bg-white text-ink hover:border-primary'}`}
                            >
                              <span className={`block text-[11px] uppercase tracking-[0.14em] ${selectedDay === i ? 'text-white/75' : 'text-mute'}`}>{weekday}</span>
                              <span className="block">{dayNum} {month}</span>
                            </button>
                          );
                        })}
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="field-label">Select time of day</div>
                  <div className="-mx-1 max-h-[14.75rem] overflow-y-auto p-1">
                    <div className="grid grid-cols-3 gap-2">
                      {loading
                        ? Array.from({ length: 6 }).map((_, i) => (
                          <div key={i} className="h-11 w-full animate-pulse rounded-xl bg-sand" />
                        ))
                        : times.map((t, i) => {
                          const [start] = t.split('-');
                          return (
                            <button
                              key={t}
                              onClick={() => setSelectedTime(i)}
                              aria-pressed={selectedTime === i}
                              className={`min-h-[44px] cursor-pointer rounded-xl border px-1 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright ${selectedTime === i ? 'border-primary bg-primary text-white' : 'border-line-strong bg-white text-ink hover:border-primary'}`}
                            >
                              {start}
                            </button>
                          );
                        })}
                    </div>
                  </div>
                </div>
                {/* <div className="mb-4">
                <div className="font-semibold text-gray-800 mb-2">Timezone</div>
                <div className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm">
                  (GMT+5:30) Chennai, Kolkata, Mumbai, New Delhi (IST)
                </div>
              </div> */}
                <Button variant="primary" className="mt-6 min-h-[50px] w-full" onClick={() => {
                  Clarity.event('Booking Continue Click');
                  setShowPaymentForm(true);
                }}>
                  Continue
                </Button>
              </div>

              {/* Payment Form Modal. Kept outside the sticky panel so its overlay sits above the navbar. */}
              {showPaymentForm && <PaymentModal
                onClose={() => setShowPaymentForm(false)}
                price={session?.price || ""}
                practitionerId={practitioner?._id || ""}
                practitionerEmail={practitioner?.email || ""}
                date={selectedDayDate}
                slot={times[selectedTime]}
              />}
            </>
          )}
        </aside>

        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          {/* About */}
          <section>
            {loadingPractitioner ? (
              <div aria-hidden="true">
                <div className="mb-6 h-8 w-56 max-w-full animate-pulse rounded bg-sand" />
                <div className="space-y-3">
                  <div className="h-4 w-full animate-pulse rounded bg-sand" />
                  <div className="h-4 w-11/12 animate-pulse rounded bg-sand" />
                  <div className="h-4 w-4/5 animate-pulse rounded bg-sand" />
                </div>
              </div>
            ) : (
              <>
                <h2 className="mb-5 text-[2rem] font-medium leading-tight text-primary md:text-[2.4rem]">About {session.practitioner.name}</h2>
                <div className={`${richTextClass} whitespace-pre-line`}>
                  {/* Rendered as HTML for rich content. Ensure content is sanitized upstream. */}
                  <span dangerouslySetInnerHTML={{ __html: session?.description || '' }} />
                </div>
              </>
            )}
          </section>

          {/* Consultee Stories Section */}
          <section className="mt-12 border-t border-line pt-12 md:mt-16 md:pt-16">
            <div className="mb-8">
              <h2 className="text-[2rem] font-medium leading-tight text-primary md:text-[2.4rem]">Consultee Stories</h2>
              <p className="lead mt-3 max-w-2xl">Real stories of healing, clarity, and transformation from our Najoomi family. Your journey to peace and purpose can begin here, too.</p>
            </div>
            <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {practitioner?.reviews && practitioner.reviews.length > 0 ? (
                practitioner.reviews.map((review, idx) => (
                  <figure key={idx} className="card flex flex-col p-6">
                    <svg width="26" height="20" viewBox="0 0 26 20" fill="currentColor" className="mb-4 text-gold-light" aria-hidden="true">
                      <path d="M0 20V11.6C0 5.2 3.6 1.2 10 0l1 2.4C7.6 3.4 6 5.6 5.8 8.6H10V20H0zm15 0V11.6C15 5.2 18.6 1.2 25 0l1 2.4c-3.4 1-5 3.2-5.2 6.2H25V20H15z" />
                    </svg>
                    <blockquote className="mb-5 font-display text-[1.35rem] font-medium leading-[1.4] text-primary">“{review.text}”</blockquote>
                    <figcaption className="mt-auto text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-deep">{review.name}</figcaption>
                  </figure>
                ))
              ) : (
                <div className="col-span-full rounded-3xl border border-dashed border-line-strong px-6 py-8 text-center text-mute">
                  No testimonials yet for this practitioner. Be the first to share your story!
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
      <PractitionerStandardsGrid />
    </main>
  );
}
