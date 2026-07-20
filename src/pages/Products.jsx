import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { categories, contactInfo } from "../data/products";
import { categoryIcons } from "../components/icons";
import Reveal from "../components/Reveal";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const location = useLocation();
  const initialId = categories.some((c) => c.id === location.hash.slice(1))
    ? location.hash.slice(1)
    : categories[0].id;
  const [activeId, setActiveId] = useState(initialId);

  useEffect(() => {
    if (categories.some((c) => c.id === location.hash.slice(1))) {
      setActiveId(location.hash.slice(1));
    }
  }, [location.hash]);

  const active = categories.find((c) => c.id === activeId) ?? categories[0];

  return (
    <div>
      <section className="relative overflow-hidden bg-brand-bg text-brand-cream">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl animate-blob"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:py-14">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="uppercase tracking-widest text-brand-gold-light text-xs sm:text-sm mb-2"
          >
            What We Offer
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold"
          >
            Our Products
          </motion.h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <div className="mb-8 sm:mb-10 -mx-4 px-4 overflow-x-auto">
          <div className="flex gap-2 sm:gap-3 min-w-max sm:min-w-0 sm:flex-wrap">
            {categories.map((category) => {
              const Icon = categoryIcons[category.id];
              const isActive = category.id === activeId;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveId(category.id)}
                  className={`relative flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive ? "text-brand-bg" : "text-brand-bg/70 hover:text-brand-bg"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="category-pill"
                      className="absolute inset-0 rounded-full bg-brand-gold"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {category.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-brand-bg/70 text-sm sm:text-base mb-6 max-w-2xl">{active.tagline}</p>
            <div className="grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {active.items.map((product, i) => (
                <ProductCard key={product.name} product={product} index={i} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      <section className="relative overflow-hidden bg-brand-bg text-brand-cream">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 right-1/4 h-64 w-64 rounded-full bg-brand-gold-light/15 blur-3xl"
        />
        <Reveal direction="scale" className="relative mx-auto max-w-6xl px-4 py-12 sm:py-14 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3">Contact for Bulk Orders & Best Prices</h2>
          <p className="text-brand-cream/80 mb-6 text-sm sm:text-base">
            Reach out and we'll help you find the right materials for your job.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <a
              href={`tel:${contactInfo.phoneHref}`}
              className="rounded-full bg-brand-gold text-brand-bg px-6 py-3 font-semibold hover:bg-brand-gold-light hover:shadow-lg hover:shadow-brand-gold/20 transition-all"
            >
              Call {contactInfo.phone}
            </a>
            <Link
              to="/contact"
              className="rounded-full border border-brand-gold-light px-6 py-3 font-semibold hover:bg-brand-cream/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
