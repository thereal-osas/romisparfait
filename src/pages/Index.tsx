import { Link } from "react-router-dom";
import { Sparkles, Heart, ShieldCheck, Quote } from "lucide-react";
import Layout from "@/components/Layout";
import { formatNaira } from "@/data/parfaits";

const testimonials = [
  { quote: "I ordered 3 and they were gone before I got home 😭", author: "Temi A." },
  { quote: "Romi's parfait is the highlight of my Sunday. Genuinely.", author: "Chidi O." },
  { quote: "The packaging alone made me feel like I was eating something expensive.", author: "Funke B." },
];

const Index = () => {
  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Slowly drifting background image */}
        <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1920&q=80"
            alt=""
            className="w-full h-full object-cover animate-ken-burns"
          />
        </div>
        {/* Soft veil for readability */}
        <div className="absolute inset-0 -z-10 bg-background/70" aria-hidden="true" />
        {/* Brand-tinted gradient on top */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-background/60 via-background/40 to-primary/20" aria-hidden="true" />

        {/* Decorative floating blobs */}
        <div className="absolute top-10 -left-16 w-72 h-72 rounded-full bg-accent/15 blur-3xl animate-shimmer -z-10" aria-hidden="true" />
        <div
          className="absolute bottom-10 -right-16 w-80 h-80 rounded-full bg-coral/15 blur-3xl animate-shimmer -z-10"
          style={{ animationDelay: "1.5s" }}
          aria-hidden="true"
        />

        <div className="container py-20 md:py-32 w-full">
          <div className="max-w-2xl space-y-10 fade-in-up">
            <span
              className="inline-flex items-center gap-2 bg-accent/15 text-accent px-4 py-1.5 rounded-full text-xs font-medium tracking-wide uppercase animate-fade-in"
              style={{ animationDelay: "0.1s" }}
            >
              <Sparkles size={14} className="animate-shimmer" /> Fresh every Sunday
            </span>
            <h1 className="font-serif text-5xl md:text-7xl leading-[1.1] text-primary text-balance tracking-tight">
              Made with love.
              <br />
              <span className="italic text-coral block mt-3">Eaten with joy.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-md leading-relaxed pt-2">
              Homemade parfaits crafted fresh every Sunday — order yours before Saturday and pay online.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/order"
                className="bg-coral text-coral-foreground rounded-full px-8 py-3.5 font-medium shadow-glow hover:-translate-y-0.5 hover:scale-105 transition-smooth"
              >
                Order Now
              </Link>
              <Link
                to="/menu"
                className="border-2 border-primary text-primary rounded-full px-8 py-3.5 font-medium hover:bg-primary hover:text-primary-foreground hover:scale-105 transition-smooth"
              >
                See the Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="gold-divider" />

      {/* WHY ROMI'S */}
      <section className="container py-16 md:py-24">
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl text-primary mb-4">
            Why everyone keeps coming back
          </h2>
          <p className="text-muted-foreground italic">A few small reasons that make a big difference.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Sparkles, title: "Made fresh", body: "Every parfait is made the same day. No shortcuts." },
            { icon: ShieldCheck, title: "Pay before pickup", body: "Secure your order online. No awkward reminders." },
            { icon: Heart, title: "Made with real love", body: "Romi puts her heart in every single layer." },
          ].map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="bg-card rounded-3xl p-8 shadow-soft border border-border/50 hover:-translate-y-1 transition-smooth"
            >
              <div className="w-12 h-12 rounded-2xl bg-secondary/60 flex items-center justify-center mb-5">
                <Icon className="text-primary" size={22} />
              </div>
              <h3 className="font-serif text-2xl text-primary mb-2">{title}</h3>
              <p className="text-muted-foreground leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED — DRAMATIC PLUM */}
      <section className="bg-gradient-plum text-primary-foreground">
        <div className="container py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-accent font-sans text-xs tracking-[0.2em] uppercase">This week's special</span>
            <h2 className="font-serif text-4xl md:text-6xl mt-4 mb-6 leading-tight">
              The Signature
              <br />
              <span className="italic text-accent">Strawberry Dream</span>
            </h2>
            <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8 max-w-md">
              Creamy Greek yoghurt layered with fresh strawberries, crunchy granola, and a drizzle of honey. A perfect balance of rich and refreshing.
            </p>
            <div className="flex items-center gap-6 mb-8">
              <span className="font-serif text-3xl text-accent">{formatNaira(4500)}</span>
              <div className="h-px flex-1 bg-accent/40" />
            </div>
            <Link
              to="/order"
              className="inline-block bg-coral text-coral-foreground rounded-full px-8 py-3.5 font-medium shadow-glow hover:-translate-y-0.5 transition-smooth"
            >
              Order This
            </Link>
          </div>
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-coral/20 blur-3xl" />
            <img
              src="https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=900&q=80"
              alt="Signature strawberry parfait close-up"
              loading="lazy"
              className="relative rounded-[2rem] w-full aspect-square object-cover border-4 border-accent/30"
            />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container py-20 md:py-28">
        <div className="text-center mb-14">
          <h2 className="font-serif text-4xl md:text-5xl text-primary">What people are saying</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="bg-secondary/40 rounded-3xl p-8 relative hover:-translate-y-1 transition-smooth"
            >
              <Quote className="text-accent mb-4" size={28} fill="currentColor" />
              <p className="font-serif text-xl text-primary leading-snug mb-5">"{t.quote}"</p>
              <p className="text-sm text-muted-foreground italic">— {t.author}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ORDER CTA BANNER */}
      <section className="bg-primary text-primary-foreground">
        <div className="container py-16 md:py-20 text-center">
          <h2 className="font-serif text-4xl md:text-5xl mb-3">Orders close every Saturday.</h2>
          <p className="text-primary-foreground/70 text-lg italic mb-8">Don't miss your Sunday treat.</p>
          <Link
            to="/order"
            className="inline-block bg-coral text-coral-foreground rounded-full px-10 py-4 text-lg font-medium shadow-glow hover:-translate-y-0.5 transition-smooth"
          >
            Order Now
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
