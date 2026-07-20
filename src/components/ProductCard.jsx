import { motion } from "framer-motion";
import { productIcons } from "./icons";

export default function ProductCard({ product, index = 0, compact = false }) {
  const Icon = productIcons[product.name];
  const hasMedia = Boolean(product.image || product.swatch);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group h-full overflow-hidden rounded-2xl bg-white shadow-sm border border-brand-gold/20 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-gold/10 transition-all duration-300"
    >
      {product.image ? (
        <div className="aspect-[4/3] w-full overflow-hidden bg-brand-cream">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      ) : product.swatch ? (
        <div className="relative aspect-[4/3] w-full overflow-hidden" style={{ background: product.swatch }}>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white/0 via-white/40 to-white/0 animate-shimmer" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-sm ring-1 ring-white/40 group-hover:scale-110 transition-transform duration-300">
              {Icon && <Icon />}
            </div>
          </div>
        </div>
      ) : null}

      <div className={compact ? "p-4" : "p-6"}>
        {!hasMedia && (
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold/15 text-brand-gold-dark group-hover:bg-brand-gold group-hover:text-brand-bg transition-colors duration-300">
            {Icon && <Icon />}
          </div>
        )}
        <div className={`h-1 w-10 rounded-full bg-brand-gold group-hover:w-16 transition-all duration-300 ${compact ? "mb-3" : "mb-4"}`} />
        <h3 className={`font-display font-semibold text-brand-bg mb-2 ${compact ? "text-sm sm:text-base" : "text-lg"}`}>
          {product.name}
        </h3>
        <p className={`text-brand-bg/70 ${compact ? "text-xs line-clamp-2" : "text-sm"}`}>{product.description}</p>
      </div>
    </motion.div>
  );
}
