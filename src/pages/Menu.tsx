import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { parfaits, formatNaira, type Parfait } from "@/data/parfaits";

const Menu = () => {
  return (
    <Layout>
      {/* HEADER */}
      <section className="bg-gradient-plum text-primary-foreground">
        <div className="container py-16 md:py-24 text-center">
          <h1 className="font-serif text-primary text-5xl md:text-6xl mb-4">
            Our <span className="italic text-accent">Parfaits</span>
          </h1>
          <p className="text-primary-foreground/75 max-w-md mx-auto">
            Pick your favourite, place your order, and we'll handle the rest.
          </p>
        </div>
      </section>

      {/* GRID */}
      <section className="container py-16 md:py-20">
        <div className="grid gap-8 md:grid-cols-2">
          {parfaits.map((p: Parfait) => (
            <article
              key={p.id}
              className="bg-card rounded-3xl overflow-hidden shadow-soft border border-border/40 hover:-translate-y-1 transition-smooth flex flex-col"
            >
              <div className="relative">
                {p.tag && (
                  <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs uppercase tracking-wider font-medium px-3 py-1.5 rounded-full shadow-gold">
                    {p.tag}
                  </span>
                )}
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <h2 className="font-serif text-3xl text-primary mb-2">{p.name}</h2>
                <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                  {p.description}
                </p>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-serif text-2xl text-coral">{formatNaira(p.price)}</span>
                  <Link
                    to={`/order?flavour=${p.id}`}
                    className="bg-primary text-primary-foreground rounded-full px-6 py-2.5 text-sm font-medium hover:bg-coral transition-smooth"
                  >
                    Order This
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CUSTOM ORDER BANNER */}
        <div className="mt-16 bg-secondary/50 border border-accent/30 rounded-3xl p-10 md:p-14 text-center shadow-gold">
          <span className="text-accent text-xs tracking-[0.2em] uppercase">Custom orders</span>
          <h2 className="font-serif text-3xl md:text-4xl text-primary mt-3 mb-4">
            Want something special?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-7">
            We do custom orders — extra toppings, different sizes, event orders, and more. Tell us what you want.
          </p>
          <Link
            to="/order?custom=1"
            className="inline-block bg-coral text-coral-foreground rounded-full px-8 py-3.5 font-medium shadow-glow hover:-translate-y-0.5 transition-smooth"
          >
            Request Custom Order
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Menu;
