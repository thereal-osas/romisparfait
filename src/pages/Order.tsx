import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Layout from "@/components/Layout";
import { parfaits, formatNaira, type Parfait } from "@/data/parfaits";
import {
  Lock,
  Minus,
  Plus,
  MessageCircle,
  CheckCircle2,
  Copy,
  Check,
  Upload,
} from "lucide-react";

const REGULAR_PRICE = 4500;
const DELIVERY_FEE = 500;
const WHATSAPP_NUMBER = "2347066019235";

const BANK_DETAILS = {
  bank: "Moniepoint MFB",
  accountNumber: "5161764494",
  accountName: "Olajumoke Basorun",
};

const DELIVERY_DAYS = "Wednesdays, Saturdays & Sundays";

export type Order = {
  id: string;
  date: string;
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  flavour: string;
  quantity: number;
  delivery: "delivery";
  address: string;
  notes: string;
  custom: boolean;
  customNotes: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: "pending" | "confirmed" | "rejected";
  proofFileName?: string;
};

const Order = () => {
  const [params] = useSearchParams();
  const initialFlavour = params.get("flavour") || parfaits[0].id;
  const initialCustom = params.get("custom") === "1";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsappSame, setWhatsappSame] = useState(true);
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");

  const [flavour, setFlavour] = useState(initialFlavour);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");

  const [address, setAddress] = useState("");

  const [custom, setCustom] = useState(initialCustom);
  const [customNotes, setCustomNotes] = useState("");

  const [proofFile, setProofFile] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<Order | null>(null);

  const subtotal = REGULAR_PRICE * quantity;
  const total = subtotal + DELIVERY_FEE;

  const selectedFlavour = useMemo(
    () => parfaits.find((p: Parfait) => p.id === flavour) ?? parfaits[0],
    [flavour]
  );

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const copyAccount = () => {
    navigator.clipboard.writeText(BANK_DETAILS.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validate = () => {
    if (!name.trim()) return "Please enter your name.";
    if (!phone.trim() || phone.replace(/\D/g, "").length < 10)
      return "Please enter a valid phone number.";
    if (
      !whatsappSame &&
      (!whatsapp.trim() || whatsapp.replace(/\D/g, "").length < 10)
    )
      return "Please enter a valid WhatsApp number.";
    if (!email.trim() || !/.+@.+\..+/.test(email))
      return "Please enter a valid email for your receipt.";
    if (!address.trim()) return "Please enter your delivery address.";
    if (custom && !customNotes.trim())
      return "Please describe your custom order.";
    if (!proofFile) return "Please upload proof of bank transfer payment.";
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      alert(err);
      return;
    }

    setSubmitting(true);

    const order: Order = {
      id: `RMI-${Date.now()}`,
      date: new Date().toISOString(),
      name: name.trim(),
      phone: phone.trim(),
      whatsapp: whatsappSame ? phone.trim() : whatsapp.trim(),
      email: email.trim(),
      flavour: selectedFlavour.name,
      quantity,
      delivery: "delivery",
      address: address.trim(),
      notes: notes.trim(),
      custom,
      customNotes: customNotes.trim(),
      subtotal,
      deliveryFee: DELIVERY_FEE,
      total,
      status: "pending",
      proofFileName: proofFile?.name,
    };

    // Persist to localStorage for admin
    const existing: Order[] = JSON.parse(
      localStorage.getItem("romi_orders") || "[]"
    );
    localStorage.setItem(
      "romi_orders",
      JSON.stringify([order, ...existing])
    );

    setSubmitting(false);
    setSuccess(order);
  };

  if (success) {
    const message = encodeURIComponent(
      `Hi Romi! I just placed an order on your website.\n\n` +
        `📋 *Order ID:* ${success.id}\n` +
        `👤 *Name:* ${success.name}\n` +
        `🍓 *Flavour:* ${success.flavour} ×${success.quantity}\n` +
        `🏠 *Delivery address:* ${success.address}\n` +
        `💰 *Total paid:* ${formatNaira(success.total)}\n\n` +
        `I've sent the bank transfer. Please confirm when you receive it. Thank you! 🙏`
    );

    return (
      <Layout>
        <section className="container py-20 md:py-28">
          <div className="max-w-xl mx-auto text-center bg-card rounded-3xl p-10 md:p-14 shadow-soft border border-accent/30">
            <div className="w-20 h-20 mx-auto rounded-full bg-secondary/60 flex items-center justify-center mb-6">
              <CheckCircle2 className="text-coral" size={42} />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-primary mb-4">
              Order submitted! <span className="text-coral">🎉</span>
            </h1>
            <p className="text-muted-foreground mb-2">
              Romi will review your transfer proof and confirm your order via WhatsApp.
            </p>
            <p className="text-xs text-muted-foreground mb-8">
              Order ID:{" "}
              <span className="font-mono font-semibold text-primary">
                {success.id}
              </span>
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-coral text-coral-foreground rounded-full px-8 py-3.5 font-medium shadow-glow hover:-translate-y-0.5 transition-smooth"
            >
              <MessageCircle size={18} />
              Notify Romi on WhatsApp
            </a>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* HEADER */}
      <section className="bg-gradient-plum text-primary-foreground">
        <div className="container py-14 md:py-20 text-center">
          <h1 className="font-serif text-4xl md:text-6xl mb-3">
            Place Your <span className="italic text-accent">Order</span>
          </h1>
          <p className="text-primary-foreground/75 max-w-lg mx-auto">
            Fill in your details, choose your parfait, and transfer payment.
            Romi will confirm via WhatsApp.
          </p>
        </div>
      </section>

      <section className="container py-14 md:py-20">
        <div className="grid lg:grid-cols-[1fr_380px] gap-10 items-start">
          <form onSubmit={handleSubmit} className="space-y-10">

            {/* STEP 1 — Details */}
            <Step number="1" title="Your details">
              <Field label="Full name">
                <input
                  className={inputCls}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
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
                <input
                  type="email"
                  className={inputCls}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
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
                  <input
                    type="tel"
                    className={inputCls}
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                  />
                </Field>
              )}
            </Step>

            {/* STEP 2 — Parfait */}
            <Step number="2" title="Your parfait">
              <div>
                <label className="block text-sm font-medium text-primary mb-3">
                  Choose your flavour
                </label>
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
                <label className="block text-sm font-medium text-primary mb-3">
                  Cup size
                </label>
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

              <Field label="Any special instructions? (optional)">
                <textarea
                  className={`${inputCls} min-h-[90px] resize-none`}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </Field>
            </Step>

            {/* STEP 3 — Delivery */}
            <Step number="3" title="Delivery details">
              <div className="rounded-2xl border-2 border-coral bg-coral/5 p-4 flex flex-col gap-1">
                <p className="font-serif text-lg text-primary">Home Delivery</p>
                <p className="text-sm text-muted-foreground">
                  +{formatNaira(DELIVERY_FEE)} fee — available {DELIVERY_DAYS} only
                </p>
              </div>
              <Field label="Delivery address">
                <input
                  className={inputCls}
                  placeholder="Full street address, area, city"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </Field>
            </Step>

            {/* STEP 4 — Custom order */}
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
                    Custom orders require at least 1 week notice. Romi will
                    contact you to confirm and agree on pricing.
                  </p>
                </>
              )}
            </Step>

            {/* STEP 5 — Bank Transfer */}
            <Step number="5" title="Bank transfer payment">
              {/* Bank details card */}
              <div className="rounded-2xl border-2 border-accent/40 bg-secondary/30 p-5 space-y-3">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  Transfer to this account
                </p>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-serif text-2xl text-primary font-semibold">
                      {BANK_DETAILS.accountNumber}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {BANK_DETAILS.accountName}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {BANK_DETAILS.bank}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={copyAccount}
                    className="flex items-center gap-1.5 bg-primary text-primary-foreground rounded-full px-4 py-2 text-sm font-medium hover:bg-coral transition-smooth flex-shrink-0"
                  >
                    {copied ? (
                      <><Check size={14} /> Copied!</>
                    ) : (
                      <><Copy size={14} /> Copy</>
                    )}
                  </button>
                </div>
                <p className="text-xs text-muted-foreground italic">
                  Transfer the exact amount shown in the order summary, then
                  upload your payment screenshot below.
                </p>
              </div>

              {/* Upload proof */}
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  Upload proof of payment <span className="text-coral">*</span>
                </label>
                <div
                  onClick={() => fileRef.current?.click()}
                  className={`cursor-pointer border-2 border-dashed rounded-2xl p-6 text-center transition-colors ${
                    proofFile
                      ? "border-accent bg-accent/5"
                      : "border-border hover:border-coral hover:bg-coral/5"
                  }`}
                >
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      setProofFile(e.target.files?.[0] ?? null)
                    }
                  />
                  {proofFile ? (
                    <div className="flex items-center justify-center gap-2 text-accent">
                      <Check size={20} />
                      <span className="text-sm font-medium">
                        {proofFile.name}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <Upload size={24} />
                      <p className="text-sm">
                        Tap to upload your payment screenshot
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Lock note */}
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Lock size={12} />
                Your order will only be confirmed once Romi verifies your transfer.
              </p>
            </Step>
          </form>

          {/* ORDER SUMMARY SIDEBAR */}
          <aside className="lg:sticky lg:top-28">
            <div className="bg-card rounded-3xl shadow-soft border border-border/50 p-7">
              <h3 className="font-serif text-2xl text-primary mb-5">
                Order summary
              </h3>
              <div className="space-y-3 text-sm">
                <Row
                  label="Flavour"
                  value={
                    flavour === "surprise"
                      ? "Surprise Me!"
                      : selectedFlavour.name
                  }
                />
                <Row label="Size" value="Regular" />
                <Row label="Quantity" value={String(quantity)} />
                <Row label="Subtotal" value={formatNaira(subtotal)} />
                <Row label="Delivery" value={formatNaira(DELIVERY_FEE)} />
              </div>
              <div className="my-5 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
              <div className="flex items-baseline justify-between mb-3">
                <span className="text-sm text-muted-foreground">Total</span>
                <span className="font-serif text-3xl text-primary">
                  {formatNaira(total)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-6 italic">
                Transfer exactly {formatNaira(total)} to{" "}
                <span className="font-semibold text-primary not-italic">
                  {BANK_DETAILS.accountNumber}
                </span>
              </p>

              <button
                type="submit"
                form=""
                onClick={(e) => {
                  const form = document.querySelector("form");
                  if (form) {
                    e.preventDefault();
                    form.requestSubmit();
                  }
                }}
                disabled={submitting}
                className="w-full bg-coral text-coral-foreground rounded-full px-6 py-4 font-medium shadow-glow hover:-translate-y-0.5 transition-smooth disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {submitting ? "Submitting…" : "Submit Order"}
              </button>

              <div className="mt-4 rounded-xl bg-secondary/40 border border-accent/20 p-3 text-xs text-muted-foreground text-center">
                📅 Delivery available{" "}
                <span className="font-semibold text-primary">
                  Wed, Sat & Sun
                </span>{" "}
                only
              </div>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
};

/* ─── Shared styled helpers ─────────────────────────────────────────────── */

const inputCls =
  "w-full bg-card border border-border rounded-xl px-4 py-3 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-coral/40 focus:border-coral transition-all";

const Step = ({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) => (
  <section className="bg-card rounded-3xl border border-border/50 shadow-soft p-7 md:p-9 space-y-5">
    <div className="flex items-center gap-3 mb-2">
      <span className="w-9 h-9 rounded-full bg-secondary text-primary font-serif text-lg flex items-center justify-center flex-shrink-0">
        {number}
      </span>
      <h2 className="font-serif text-2xl md:text-3xl text-primary">{title}</h2>
    </div>
    {children}
  </section>
);

const Field = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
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

export default Order;
