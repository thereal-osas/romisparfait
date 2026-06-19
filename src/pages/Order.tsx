import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Layout from "@/components/Layout";
import { parfaits, formatNaira, type Parfait } from "@/data/parfaits";
import { Lock, Minus, Plus, MessageCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

// TODO: Replace with Romi's Paystack public key once her account is set up.
// Steps for owner: Go to paystack.com → Sign up → Go to Settings → Verify bank details:
//   Bank: Moniepoint MFB
//   Account Number: 5161764494
//   Account Name: Olajumoke Basorun
// Once verified, copy your Public Key from Settings → API Keys and replace this value.
const PAYSTACK_PUBLIC_KEY = "pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";

const REGULAR_PRICE = 4500;
const DELIVERY_FEE = 500;
const WHATSAPP_NUMBER = "2347066019235";

declare global {
  interface Window {
    PaystackPop?: any;
  }
}

type SuccessInfo = {
  reference: string;
  name: string;
  flavour: string;
  quantity: number;
};

const Order = () => {
  const [params] = useSearchParams();
  const initialFlavour = params.get("flavour") || parfaits[0].id;
  const initialCustom = params.get("custom") === "1";

  // Step 1
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsappSame, setWhatsappSame] = useState(true);
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");

  // Step 2
  const [flavour, setFlavour] = useState(initialFlavour);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");

  // Step 3
  const [delivery, setDelivery] = useState<"pickup" | "delivery">("pickup");
  const [address, setAddress] = useState("");

  // Step 4
  const [custom, setCustom] = useState(initialCustom);
  const [customNotes, setCustomNotes] = useState("");

  const [paying, setPaying] = useState(false);
  const [success, setSuccess] = useState<SuccessInfo | null>(null);

  // Load Paystack inline script
  useEffect(() => {
    if (document.querySelector('script[src="https://js.paystack.co/v1/inline.js"]')) return;
    const s = document.createElement("script");
    s.src = "https://js.paystack.co/v1/inline.js";
    s.async = true;
    document.body.appendChild(s);
  }, []);

  const subtotal = REGULAR_PRICE * quantity;
  const deliveryFee = delivery === "delivery" ? DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;
  const selectedFlavour = useMemo(
    () => parfaits.find((p: Parfait) => p.id === flavour) ?? parfaits[0],
    [flavour]
  );

  const validate = () => {
    if (!name.trim()) return "Please enter your name.";
    if (!phone.trim() || phone.replace(/\D/g, "").length < 10) return "Please enter a valid phone number.";
    if (!whatsappSame && (!whatsapp.trim() || whatsapp.replace(/\D/g, "").length < 10))
      return "Please enter a valid WhatsApp number.";
    if (!email.trim() || !/.+@.+\..+/.test(email)) return "Please enter a valid email for your receipt.";
    if (delivery === "delivery" && !address.trim()) return "Please enter a delivery address.";
    if (custom && !customNotes.trim()) return "Please describe your custom order.";
    return null;
  };

  const handlePay = () => {
    const err = validate();
    if (err) {
      toast.error(err);
      return;
    }

    if (!window.PaystackPop) {
      toast.error("Payment is loading — please try again in a moment.");
      return;
    }

    setPaying(true);
    const reference = `RMI-${Date.now()}`;
    const handler = window.PaystackPop.setup({
      key: PAYSTACK_PUBLIC_KEY,
      email,
      amount: total * 100, // kobo
      currency: "NGN",
      ref: reference,
      metadata: {
        custom_fields: [
          { display_name: "Customer", variable_name: "customer", value: name },
          { display_name: "Phone", variable_name: "phone", value: phone },
          { display_name: "Flavour", variable_name: "flavour", value: selectedFlavour.name },
          { display_name: "Quantity", variable_name: "quantity", value: String(quantity) },
          { display_name: "Fulfilment", variable_name: "fulfilment", value: delivery },
        ],
      },
      callback: (response: { reference: string }) => {
        setPaying(false);
        setSuccess({
          reference: response.reference,
          name,
          flavour: selectedFlavour.name,
          quantity,
        });
      },
      onClose: () => {
        setPaying(false);
        toast("Payment window closed. You can try again any time.");
      },
    });
    handler.openIframe();
  };

  if (success) {
    const message = encodeURIComponent(
      `Hi Romi! I just placed an order on your website. My name is ${success.name}, I ordered ${success.flavour} x${success.quantity}. Order reference: ${success.reference}`
    );
    return (
      <Layout>
        <section className="container py-20 md:py-28">
          <div className="max-w-xl mx-auto text-center bg-card rounded-3xl p-10 md:p-14 shadow-soft border border-accent/30">
            <div className="w-20 h-20 mx-auto rounded-full bg-secondary/60 flex items-center justify-center mb-6">
              <CheckCircle2 className="text-coral" size={42} />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-primary mb-4">
              Your order is confirmed! <span className="text-coral">🎉</span>
            </h1>
            <p className="text-muted-foreground mb-2">
              Romi will reach out on WhatsApp to confirm your pickup or delivery details.
            </p>
            <p className="text-xs text-muted-foreground mb-8">
              Reference: <span className="font-mono">{success.reference}</span>
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-coral text-coral-foreground rounded-full px-8 py-3.5 font-medium shadow-glow hover:-translate-y-0.5 transition-smooth"
            >
              <MessageCircle size={18} />
              Chat with Romi on WhatsApp
            </a>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="bg-gradient-plum text-primary-foreground">
        <div className="container py-14 md:py-20 text-center">
          <h1 className="font-serif text-4xl md:text-6xl mb-3">
            Place Your <span className="italic text-accent">Order</span>
          </h1>
          <p className="text-primary-foreground/75 max-w-lg mx-auto">
            Fill in your details, choose your parfait, and pay securely. Romi will confirm via WhatsApp.
          </p>
        </div>
      </section>

      <section className="container py-14 md:py-20">
        <div className="grid lg:grid-cols-[1fr_380px] gap-10 items-start">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handlePay();
            }}
            className="space-y-10"
          >
            {/* STEP 1 */}
            <Step number="1" title="Your details">
              <Field label="Full name">
                <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} required />
              </Field>
              <Field label="Phone number">
                <input
                  type="tel"
                  className={inputCls}
                  placeholder="0801 234 5678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </Field>
              <Field label="Email (for receipt)">
                <input type="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} required />
              </Field>
              <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={whatsappSame}
                  onChange={(e) => setWhatsappSame(e.target.checked)}
                  className="accent-coral w-4 h-4"
                />
                WhatsApp number is the same as my phone number
              </label>
              {!whatsappSame && (
                <Field label="WhatsApp number">
                  <input type="tel" className={inputCls} value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} />
                </Field>
              )}
            </Step>

            {/* STEP 2 */}
            <Step number="2" title="Your parfait">
              <div>
                <label className="block text-sm font-medium text-primary mb-3">Choose your flavour</label>
                <div className="grid sm:grid-cols-2 gap-3">
                  {parfaits.map((p: Parfait) => (
                    <FlavourCard
                      key={p.id}
                      selected={flavour === p.id}
                      onClick={() => setFlavour(p.id)}
                      name={p.name}
                      image={p.image}
                    />
                  ))}
                  <FlavourCard
                    selected={flavour === "surprise"}
                    onClick={() => setFlavour("surprise")}
                    name="Surprise Me!"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-primary mb-3">Cup size</label>
                <div className="grid sm:grid-cols-3 gap-3">
                  <SizeOption selected label="Regular" sub={formatNaira(REGULAR_PRICE)} />
                  <SizeOption disabled label="Large" sub="Coming soon" />
                  <SizeOption disabled label="Mini" sub="Coming soon" />
                </div>
              </div>

              <Field label="Quantity">
                <div className="inline-flex items-center bg-card border border-border rounded-full overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-4 py-2.5 hover:bg-secondary/40 transition-colors"
                    aria-label="Decrease"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-6 font-serif text-xl">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="px-4 py-2.5 hover:bg-secondary/40 transition-colors"
                    aria-label="Increase"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </Field>

              <div>
                <label className="block text-sm font-medium text-primary mb-3">Extra toppings</label>
                <div className="grid sm:grid-cols-3 gap-2">
                  {["Extra granola", "Extra fruit", "Extra drizzle"].map((t) => (
                    <label
                      key={t}
                      className="flex items-center gap-2 text-sm bg-muted/40 border border-border rounded-xl px-3 py-2.5 opacity-60 cursor-not-allowed"
                    >
                      <input type="checkbox" disabled className="w-4 h-4" />
                      <span>
                        {t} <span className="italic text-xs text-muted-foreground">(soon)</span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <Field label="Any special instructions? (optional)">
                <textarea
                  className={`${inputCls} min-h-[90px] resize-none`}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </Field>
            </Step>

            {/* STEP 3 */}
            <Step number="3" title="Delivery or pickup">
              <div className="grid sm:grid-cols-2 gap-3">
                <Radio
                  selected={delivery === "pickup"}
                  onClick={() => setDelivery("pickup")}
                  title="Church pickup"
                  sub="Free"
                />
                <Radio
                  selected={delivery === "delivery"}
                  onClick={() => setDelivery("delivery")}
                  title="Delivery"
                  sub={`+${formatNaira(DELIVERY_FEE)} — Lagos only`}
                />
              </div>
              {delivery === "delivery" && (
                <Field label="Delivery address">
                  <input className={inputCls} value={address} onChange={(e) => setAddress(e.target.value)} required />
                </Field>
              )}
            </Step>

            {/* STEP 4 */}
            <Step number="4" title="Custom / event order">
              <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={custom}
                  onChange={(e) => setCustom(e.target.checked)}
                  className="accent-coral w-4 h-4"
                />
                I want a custom or event order
              </label>
              {custom && (
                <>
                  <Field label="Describe your custom order">
                    <textarea
                      className={`${inputCls} min-h-[110px] resize-none`}
                      placeholder="Event size, theme, special requests…"
                      value={customNotes}
                      onChange={(e) => setCustomNotes(e.target.value)}
                    />
                  </Field>
                  <p className="text-xs text-muted-foreground italic">
                    Custom orders require at least 1 week notice. Romi will contact you to confirm and agree on pricing.
                  </p>
                </>
              )}
            </Step>
          </form>

          {/* SUMMARY */}
          <aside className="lg:sticky lg:top-28">
            <div className="bg-card rounded-3xl shadow-soft border border-border/50 p-7">
              <h3 className="font-serif text-2xl text-primary mb-5">Order summary</h3>
              <div className="space-y-3 text-sm">
                <Row label="Flavour" value={flavour === "surprise" ? "Surprise Me!" : selectedFlavour.name} />
                <Row label="Size" value="Regular" />
                <Row label="Quantity" value={String(quantity)} />
                <Row label="Subtotal" value={formatNaira(subtotal)} />
                <Row label="Delivery" value={delivery === "delivery" ? formatNaira(DELIVERY_FEE) : "Free"} />
              </div>
              <div className="my-5 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
              <div className="flex items-baseline justify-between mb-6">
                <span className="text-sm text-muted-foreground">Total</span>
                <span className="font-serif text-3xl text-primary">{formatNaira(total)}</span>
              </div>

              <button
                type="button"
                onClick={handlePay}
                disabled={paying}
                className="w-full bg-coral text-coral-foreground rounded-full px-6 py-4 font-medium shadow-glow hover:-translate-y-0.5 transition-smooth disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {paying ? "Opening payment…" : `Pay ${formatNaira(total)} with Paystack`}
              </button>
              <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground mt-4 text-center">
                <Lock size={12} /> Payments are secure and go directly to Romi's account.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
};

const inputCls =
  "w-full bg-card border border-border rounded-xl px-4 py-3 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-coral/40 focus:border-coral transition-all";

const Step = ({ number, title, children }: { number: string; title: string; children: React.ReactNode }) => (
  <section className="bg-card rounded-3xl border border-border/50 shadow-soft p-7 md:p-9 space-y-5">
    <div className="flex items-center gap-3 mb-2">
      <span className="w-9 h-9 rounded-full bg-secondary text-primary font-serif text-lg flex items-center justify-center">
        {number}
      </span>
      <h2 className="font-serif text-2xl md:text-3xl text-primary">{title}</h2>
    </div>
    {children}
  </section>
);

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="block text-sm font-medium text-primary mb-2">{label}</span>
    {children}
  </label>
);

const Row = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-center justify-between">
    <span className="text-muted-foreground">{label}</span>
    <span className="text-primary font-medium">{value}</span>
  </div>
);

const FlavourCard = ({
  selected,
  onClick,
  name,
  image,
}: {
  selected: boolean;
  onClick: () => void;
  name: string;
  image?: string;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`group flex items-center gap-3 text-left p-3 rounded-2xl border-2 transition-all ${
      selected
        ? "border-coral bg-coral/5 shadow-glow"
        : "border-border bg-card hover:border-accent"
    }`}
  >
    <div className="w-14 h-14 rounded-xl overflow-hidden bg-secondary/60 flex items-center justify-center flex-shrink-0">
      {image ? (
        <img src={image} alt="" className="w-full h-full object-cover" />
      ) : (
        <span className="text-2xl">✦</span>
      )}
    </div>
    <span className="font-serif text-lg text-primary leading-tight">{name}</span>
  </button>
);

const SizeOption = ({
  selected,
  disabled,
  label,
  sub,
}: {
  selected?: boolean;
  disabled?: boolean;
  label: string;
  sub: string;
}) => (
  <div
    className={`p-4 rounded-2xl border-2 text-center transition-all ${
      disabled
        ? "border-border bg-muted/40 opacity-60 cursor-not-allowed"
        : selected
        ? "border-coral bg-coral/5 shadow-glow"
        : "border-border bg-card"
    }`}
  >
    <p className="font-serif text-lg text-primary">{label}</p>
    <p className="text-xs text-muted-foreground mt-1">{sub}</p>
  </div>
);

const Radio = ({
  selected,
  onClick,
  title,
  sub,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
  sub: string;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`p-4 rounded-2xl border-2 text-left transition-all ${
      selected ? "border-coral bg-coral/5 shadow-glow" : "border-border bg-card hover:border-accent"
    }`}
  >
    <p className="font-serif text-lg text-primary">{title}</p>
    <p className="text-sm text-muted-foreground">{sub}</p>
  </button>
);

export default Order;
