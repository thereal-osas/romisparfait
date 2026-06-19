import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Sparkles, Heart, Truck } from "lucide-react";
import romiimg from "@/assets/romi.jpeg"

const galleryImages = [
  "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1626078299034-94abe173c1c2?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=600&q=80",
];

const About = () => {
  return (
    <Layout>
      <section className="bg-gradient-plum text-primary-foreground">
        <div className="container py-16 md:py-24 text-center">
          <h1 className="font-serif text-primary text-5xl md:text-6xl">
            Meet <span className="italic text-accent">Romi</span>
          </h1>
        </div>
      </section>

      {/* STORY */}
      <section className="container py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="relative max-w-md mx-auto md:mx-0">
            <div className="absolute -inset-3 rounded-[2rem] border-2 border-accent/40" />
            {/* TODO: Owner to provide her actual portrait photo */}
            <img
              src={romiimg}
              alt="Portrait of Romi"
              loading="lazy"
              className="relative rounded-[2rem] w-full aspect-[4/5] object-cover shadow-soft"
            />
          </div>
          <div className="space-y-5 text-lg text-foreground/80 leading-relaxed font-serif">
            {/* TODO: Owner to personalise her own story text */}
            <p>
              Hi, I'm Romi — and I've been making parfaits since long before it became a whole business.
            </p>
            <p>
              It started simple: I'd bring a few cups to church on Sundays and they'd be gone in minutes. People kept asking for more. So here we are.
            </p>
            <p>
              Every parfait is made fresh the morning of delivery — no pre-made, no shortcuts. I use real fruit, quality cream, and way too much love.
            </p>
            <p className="italic text-coral">
              This is more than a business to me. It's my little corner of joy, and I'm so glad you found it.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="container pb-16">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: Sparkles, label: "Fresh ingredients" },
            { icon: Heart, label: "Made to order" },
            { icon: Truck, label: "Delivered with love" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="bg-secondary/40 rounded-2xl p-6 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-card flex items-center justify-center shadow-gold">
                <Icon className="text-coral" size={20} />
              </div>
              <p className="font-serif text-xl text-primary">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY STRIP */}
      <section className="py-16 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="font-serif text-4xl md:text-5xl text-primary">A little peek inside the cups</h2>
            <p className="text-muted-foreground italic mt-2 text-sm">All photos will be updated with Romi's actual product shots.</p>
          </div>
        </div>
        <div className="overflow-x-auto pb-4 px-6">
          <div className="flex gap-5 w-max mx-auto">
            {galleryImages.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Parfait ${i + 1}`}
                loading="lazy"
                className="w-64 h-64 md:w-72 md:h-72 object-cover rounded-3xl shadow-soft flex-shrink-0"
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-20 text-center">
        <h2 className="font-serif text-4xl md:text-5xl text-primary mb-8">
          Ready to try one?
        </h2>
        <Link
          to="/order"
          className="inline-block bg-coral text-coral-foreground rounded-full px-10 py-4 text-lg font-medium shadow-glow hover:-translate-y-0.5 transition-smooth"
        >
          Order Now
        </Link>
      </section>
    </Layout>
  );
};

export default About;
