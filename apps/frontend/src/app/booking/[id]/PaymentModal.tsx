import React from "react";
import Button from "@/app/components/ui/Button";
import { load } from "@cashfreepayments/cashfree-js";
import Clarity from '@microsoft/clarity';
import { trackMetaDual } from "@/app/lib/meta-pixel";


interface PaymentModalProps {
  onClose: () => void;
  price: string;
  practitionerId: string;
  date: string;
  slot: string;
  practitionerEmail: string;
}

let cashfree: { checkout: (arg0: { paymentSessionId: string; redirectTarget: string; }) => void; };

const initializeSDK = async function () {
  cashfree = await load({
    mode: "production"
  });
}
initializeSDK();

const PLATFORM_FEE = 10;

// Phone validation function for Indian and international formats
function validatePhone(phone: string) {
  // Remove spaces, dashes, parentheses
  const sanitized = phone.replace(/[\s\-()]/g, "");
  // Indian: +91XXXXXXXXXX, 91XXXXXXXXXX, or XXXXXXXXXX (10 digits, may start with 0)
  const indian = /^(\+91|91)?[6-9]\d{9}$/;
  // International: +<countrycode><number> (min 10 digits after +)
  const intl = /^\+\d{10,15}$/;
  return indian.test(sanitized) || intl.test(sanitized);
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  onClose,
  price,
  practitionerId,
  date,
  slot,
  practitionerEmail,
}) => {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");

  const [touched, setTouched] = React.useState<{ name: boolean; email: boolean; phone: boolean }>({ name: false, email: false, phone: false });

  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  console.log(error);
  function isFormValid(): boolean {
    return name.trim() !== "" && email.trim() !== "" && phone !== "";
  }

  async function handlePayment() {
    setLoading(true);
    setError("");
    // Phone validation
    // if (!validatePhone(phone)) {
    //   setTouched(t => ({ ...t, phone: true }));
    //   // setError("Please enter a valid phone number (e.g. 9090407368, +919090407368, or +16014635923)");
    //   setLoading(false);
    //   return;
    // }
    setError(null);
    try {
      const res = await fetch('/api/payment-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          amount: Number(price) + PLATFORM_FEE,
          practitioner_id: practitionerId,
          date,
          slot,
          practitioner_email: practitionerEmail,
          // Add other required fields if needed
        }),
      });
      const data = await res.json();
      if (res.ok && data.payment_session_id) {
        const checkoutOptions = {
          paymentSessionId: data.payment_session_id,
          redirectTarget: "_self",
        };
        cashfree.checkout(checkoutOptions);
        // Redirect to payment link (adjust if your backend returns a different URL)
        // window.location.href = `https://pay.najoomi.in/pay?session_id=${data.payment_session_id}`;
      } else {
        setError(data.error || 'Failed to create payment session.');
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-night-950/70 backdrop-blur-[2px]">
      <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="payment-modal-title"
          className="card relative flex w-full max-w-md flex-col gap-5 bg-white p-6 shadow-[0_30px_80px_-30px_rgba(7,40,58,0.55)] animate-fade-in sm:p-8"
        >
          <button
            type="button"
            className="absolute right-2.5 top-2.5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[1.7rem] leading-none text-mute transition-colors hover:bg-sand hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
            onClick={onClose}
            aria-label="Close"
          >
            &times;
          </button>
          <h2 id="payment-modal-title" className="pr-10 text-[1.9rem] font-semibold leading-tight text-primary">Complete Your Booking</h2>
          <form
            className="flex flex-col gap-4"
            onSubmit={e => {

              if (typeof window.gtag === 'function') {
                window.gtag('event', 'PaymentInitiated', {
                  'send_to': 'AW-17124744565/2p2SCPjk_s4aEPW62-U_',
                  'value': 1.0,
                  name,
                  email,
                  phone
                });
              }
              // Track InitiateCheckout event with Meta Pixel (client + server)
              trackMetaDual(
                'InitiateCheckout',
                {
                  email,
                  phone,
                  firstName: name.split(' ')[0],
                  lastName: name.split(' ').slice(1).join(' '),
                  source_url: window.location.href,
                },
                {
                  content_name: 'Booking',
                  content_category: 'Service',
                  value: parseFloat(price) || 0,
                  currency: 'INR',
                }
              );
              // Clarity event for payment initiation
              if (typeof Clarity !== 'undefined') {
                if (typeof Clarity.setTag === 'function') {
                  Clarity.setTag('user_name', name);
                  Clarity.setTag('user_email', email);
                  Clarity.setTag('user_phone', phone);
                }
                if (typeof Clarity.event === 'function') {
                  Clarity.event('PaymentInitiated');
                }
              }
              e.preventDefault();
              setTouched({ name: true, email: true, phone: true });
              isFormValid()
              handlePayment();
            }}
          >
            <div>
              <label htmlFor="booking-name" className="field-label">Name <span className="text-red-600">*</span></label>
              <input
                id="booking-name"
                className={`field text-base ${touched.name && !name ? 'border-red-400' : ''}`}
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                onBlur={() => setTouched({ ...touched, name: true })}
                required
              />
              {touched.name && !name && (
                <div className="mt-1.5 text-xs text-red-600">Name is required.</div>
              )}
            </div>
            <div>
              <label htmlFor="booking-email" className="field-label">Email <span className="text-red-600">*</span></label>
              <input
                id="booking-email"
                className={`field text-base ${touched.email && !email ? 'border-red-400' : ''}`}
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onBlur={() => setTouched({ ...touched, email: true })}
                required
              />
              {touched.email && !email && (
                <div className="mt-1.5 text-xs text-red-600">Email is required.</div>
              )}
            </div>
            <div>
              <label htmlFor="booking-phone" className="field-label">Phone Number <span className="text-red-600">*</span></label>
              <input
                id="booking-phone"
                className={`field text-base ${touched.phone && !phone ? 'border-red-400' : ''}`}
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                onBlur={() => setTouched({ ...touched, phone: true })}
                required
              />
              {touched.phone && !phone && (
                <div className="mt-1.5 text-xs text-red-600">Phone number is required.</div>
              )}
              {touched.phone && phone && !validatePhone(phone) && (
                <div className="mt-1.5 text-xs text-red-600">Please enter a valid phone number. Example: +919090407368, 9090407368, or +16014635923</div>
              )}
            </div>
            {/* Price Summary */}
            <div className="mt-1 rounded-2xl border border-line bg-cream px-4 text-[0.95rem]">
              {date && slot && (
                <div className="flex justify-between gap-4 border-b border-line py-3 text-mute">
                  <span>Session</span>
                  <span className="text-right text-ink">{date}, {slot}</span>
                </div>
              )}
              <div className="flex justify-between gap-4 py-3 text-ink">
                <span>Session Fee</span>
                <span>₹{price}</span>
              </div>
              <div className="flex justify-between gap-4 border-t border-line py-3 text-mute">
                <span>Platform Fee</span>
                <span>₹{PLATFORM_FEE}</span>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t border-line-strong py-3.5 text-primary">
                <span className="font-semibold">Total</span>
                <span className="font-display text-[1.8rem] font-semibold leading-none">₹{Number(price) + PLATFORM_FEE}</span>
              </div>
            </div>
            {/* {error && <div className="text-red-600 text-center mb-2">{error}</div>} */}
            <Button
              variant="primary"
              className="mt-1 min-h-[50px] w-full text-base"
              type="submit"
              disabled={loading}
            >
              {loading ? "Processing..." : "Confirm and Pay"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
