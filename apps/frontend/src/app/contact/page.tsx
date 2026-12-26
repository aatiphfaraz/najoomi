"use client";
import React, { JSX, useState } from "react";
import UpsellBanner from "../components/UpsellBanner";
import { CONTACT_FAQS, CONTACT_DETAILS } from "../constants/contact";
import Button from "../components/ui/Button";
import PageHero from "../components/ui/PageHero";
import FAQAccordion from "../components/FAQAccordion";
import { trackMetaDual } from "../lib/meta-pixel";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    
    // Track Contact form submission
    trackMetaDual(
      'Contact',
      {
        email: form.email,
        firstName: form.name.split(' ')[0],
        lastName: form.name.split(' ').slice(1).join(' '),
        source_url: window.location.href,
      },
      {
        content_name: 'Contact Form',
        content_category: form.subject,
      }
    );
    
    const mailto = `mailto:najoomi.in@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
    window.open(mailto, '_blank');
  }

  return (
    <div className="flex flex-col">
      <PageHero
        eyebrow="Contact"
        crumbs={[{ name: "Home", path: "/" }, { name: "Contact" }]}
        title="Get in Touch"
        lead="Have questions about our services or need assistance? We're here to help you on your spiritual journey."
      />
      <main className="container-x w-full pt-14 md:pt-[6.5rem]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_minmax(0,540px)] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-14">
          {/* Contact Info */}
          <div>
            <div className="eyebrow mb-3">Reach us</div>
            <h2 className="text-[2rem] font-semibold leading-tight text-primary md:text-[2.4rem]">Contact Information</h2>
            <ul className="mt-6 border-b border-line-strong">
              {CONTACT_DETAILS.map((detail: { type: string; icon: string; value: string | string[] }) => {
                const icons: Record<string, JSX.Element> = {
                  email: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path strokeLinecap="round" strokeLinejoin="round" d="M3.5 7l8.5 6 8.5-6" /></svg>,
                  phone: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M5 4h3.5l1.5 4.5-2 1.5a12 12 0 006 6l1.5-2 4.5 1.5V19a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z" /></svg>,
                  office: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-6.2 7-11.5a7 7 0 10-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>,
                  hours: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5V12l3 2" /><circle cx="12" cy="12" r="9" /></svg>,
                };
                return (
                  <li key={detail.type} className="flex items-start gap-4 border-t border-line-strong py-4">
                    <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-gold-light text-gold-deep">
                      {icons[detail.icon]}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-mute">{detail.type}</div>
                      <div className="mt-0.5 break-words text-[1.02rem] text-ink">
                        {Array.isArray(detail.value)
                          ? (detail.value as string[]).map((v: string, i: number) => <span key={i}>{v}{i !== (detail.value as string[]).length - 1 && <br />}</span>)
                          : detail.value}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Form */}
          <div className="card self-start p-6 sm:p-9 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <h2 className="text-[1.8rem] font-semibold leading-tight text-primary md:text-[2rem]">Send Us a Message</h2>
            <div className="mb-6 mt-4 h-px w-12 bg-gold-light" aria-hidden="true" />
            {submitted ? (
              <div className="py-8 text-center font-medium text-primary">
                Thank you for reaching out! We'll get back to you soon.
              </div>
            ) : (
              <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
                  <div className="flex-1">
                    <label className="field-label">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="field"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="field-label">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="field"
                      placeholder="Your email"
                    />
                  </div>
                </div>
                <div>
                  <label className="field-label">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    className="field"
                    placeholder="How can we help you?"
                  />
                </div>
                <div>
                  <label className="field-label">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="field block"
                    placeholder="Your message..."
                  />
                </div>
                <Button type="submit" variant="primary" className="mt-1 w-full sm:w-auto sm:self-start">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  Send via Email
                </Button>
              </form>
            )}
          </div>

          {/* FAQ */}
          <div className="lg:col-start-1 lg:row-start-2">
            <div className="eyebrow mb-3">Good to know</div>
            <h2 className="mb-6 text-[2rem] font-semibold leading-tight text-primary md:text-[2.4rem]">Frequently Asked Questions</h2>
            <FAQAccordion faqs={CONTACT_FAQS} showHeading={false} defaultOpen={0} />
          </div>
        </div>
      </main>
      <div className="container-x pb-10 md:pb-14">
        <UpsellBanner primaryCtaHref="/practitioners" secondaryCtaHref="/services" />
      </div>
    </div>
  );
}
