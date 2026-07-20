import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/gmt-logo.png";
import { products, categories, valueProps, contactInfo } from "../data/products";
import { categoryIcons, valuePropIcons } from "../components/icons";
import Reveal, { Stagger, StaggerItem } from "../components/Reveal";
import ProductCard from "../components/ProductCard";

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-bg to-brand-bg-light text-brand-cream">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-brand-gold/25 blur-3xl animate-blob"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -right-16 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-brand-gold-light/20 blur-3xl animate-blob-delay"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:py-20 grid gap-10 md:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="uppercase tracking-widest text-brand-gold-light text-xs sm:text-sm mb-3">
              {contactInfo.brandName}
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4">
              Enhance Your Brand with{" "}
              <span className="text-brand-gold-light">Premium Stamping Foils</span>
            </h1>
            <p className="text-brand-cream/80 mb-8 max-w-lg text-sm sm:text-base">
              Your trusted partner in premium printing materials — stamping foils, inks, varnishes, UV & IR
              lamps and silicone rubber products, supplied for bulk orders at the best prices.
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <Link
                to="/products"
                className="rounded-full bg-brand-gold text-brand-bg px-6 py-3 font-semibold hover:bg-brand-gold-light hover:shadow-lg hover:shadow-brand-gold/20 transition-all"
              >
                View Products
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-brand-gold-light px-6 py-3 font-semibold hover:bg-brand-cream/10 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.img
              src={logo}
              alt="GMT International"
              className="w-44 h-44 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-full shadow-2xl"
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>

        <div className="relative border-t border-brand-cream/10 overflow-hidden py-3">
          <div className="flex w-max animate-marquee">
            {[...products, ...products].map((product, i) => (
              <span
                key={`${product.name}-${i}`}
                className="mx-4 sm:mx-6 text-xs sm:text-sm uppercase tracking-widest text-brand-cream/60 whitespace-nowrap"
              >
                {product.name} <span className="text-brand-gold-light/70 mx-4 sm:mx-6">&bull;</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <Stagger className="mx-auto max-w-6xl px-4 py-14 sm:py-16 grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-3">
        {valueProps.map((item, i) => {
          const Icon = valuePropIcons[i];
          return (
            <StaggerItem key={item.title}>
              <div className="h-full rounded-2xl border border-brand-gold/30 bg-white/60 p-6 text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold/15 text-brand-gold-dark">
                  <Icon />
                </div>
                <h3 className="text-brand-gold-dark font-display font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-brand-bg/80">{item.description}</p>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>

      <section className="bg-brand-cream border-y border-brand-gold/20">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-16 grid gap-10 md:grid-cols-2 items-center">
          <Reveal direction="right">
            <p className="uppercase tracking-widest text-brand-gold-dark text-xs sm:text-sm mb-2">About Us</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-bg mb-4">{contactInfo.businessName}</h2>
            <p className="text-brand-bg/80 mb-6 text-sm sm:text-base">
              Operating under the GMT International brand, we deal in premium printing materials for the
              print and packaging industry — stamping foils, inks, varnishes, UV & IR lamps and silicone
              rubber products, from our facility in Bawana Industrial Area, Delhi.
            </p>
            <Link
              to="/about"
              className="inline-block rounded-full bg-brand-bg text-brand-cream px-6 py-3 font-semibold hover:bg-brand-bg-light transition-colors"
            >
              Read More
            </Link>
          </Reveal>

          <Stagger className="grid grid-cols-2 gap-3 sm:gap-4" staggerDelay={0.08}>
            {products
              .filter((product) => product.image)
              .slice(0, 4)
              .map((product, i) => (
                <StaggerItem key={product.name} direction="scale">
                  <ProductCard product={product} index={i} compact />
                </StaggerItem>
              ))}
          </Stagger>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:py-16">
        <Reveal className="text-center">
          <p className="uppercase tracking-widest text-brand-gold-dark text-xs sm:text-sm mb-2">What We Offer</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-bg mb-2">Our Product Range</h2>
          <p className="text-brand-bg/70 text-sm sm:text-base mb-10 max-w-xl mx-auto">
            {products.length} products across {categories.length} categories — browse the full catalog on the Products page.
          </p>
        </Reveal>
        <Stagger className="grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = categoryIcons[category.id];
            return (
              <StaggerItem key={category.id}>
                <Link
                  to={`/products#${category.id}`}
                  className="group block h-full rounded-2xl bg-white shadow-sm border border-brand-gold/20 p-6 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-gold/10 transition-all duration-300"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold/15 text-brand-gold-dark group-hover:bg-brand-gold group-hover:text-brand-bg transition-colors duration-300">
                    {Icon && <Icon />}
                  </div>
                  <h3 className="font-display font-semibold text-lg text-brand-bg mb-2">{category.name}</h3>
                  <p className="text-sm text-brand-bg/70 mb-3">{category.tagline}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-gold-dark">
                    {category.items.length} products
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover:translate-x-1">
                      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

      <section className="relative overflow-hidden bg-brand-bg text-brand-cream">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-gold/15 blur-3xl"
        />
        <Reveal direction="scale" className="relative mx-auto max-w-6xl px-4 py-12 sm:py-14 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3">Contact for Bulk Orders & Best Prices</h2>
          <a
            href={`tel:${contactInfo.phoneHref}`}
            className="text-brand-gold-light text-lg sm:text-xl font-semibold hover:underline"
          >
            {contactInfo.phone}
          </a>
        </Reveal>
      </section>
    </div>
  );
}
