import { motion } from "framer-motion";
import logo from "../assets/gmt-logo.png";
import { valueProps, contactInfo } from "../data/products";
import { valuePropIcons } from "../components/icons";
import Reveal, { Stagger, StaggerItem } from "../components/Reveal";

export default function About() {
  return (
    <div>
      <section className="relative overflow-hidden bg-brand-bg text-brand-cream">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl animate-blob"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:py-14">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="uppercase tracking-widest text-brand-gold-light text-xs sm:text-sm mb-2"
          >
            About Us
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold"
          >
            {contactInfo.brandName}
          </motion.h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:py-16 grid gap-10 md:grid-cols-2 items-center">
        <Reveal direction="scale" className="flex justify-center">
          <motion.img
            src={logo}
            alt="GMT International logo"
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full shadow-xl"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
        </Reveal>
        <Reveal direction="right">
          <h2 className="text-xl sm:text-2xl font-bold text-brand-bg mb-4">{contactInfo.businessName}</h2>
          <p className="text-brand-bg/80 mb-4 text-sm sm:text-base">
            GMT International is the brand under which {contactInfo.businessName} supplies premium
            printing materials to the print and packaging industry — stamping foils (hot, cold, digital
            and UV), UV and water-based inks, varnishes, UV & IR lamps, and silicone rubber rollers and
            sheets used in foiling and stamping applications.
          </p>
          <p className="text-brand-bg/80 mb-4 text-sm sm:text-base">
            Based in Bawana Industrial Area, Delhi, we work directly with printers, converters and
            packaging businesses, and are set up to handle bulk orders at competitive prices.
          </p>
          <p className="text-brand-bg/80 text-sm sm:text-base">Address: {contactInfo.address}</p>
        </Reveal>
      </section>

      <section className="bg-brand-cream border-y border-brand-gold/20">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-16">
          <Reveal className="text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-brand-bg mb-10">Why Choose Us</h2>
          </Reveal>
          <Stagger className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-3">
            {valueProps.map((item, i) => {
              const Icon = valuePropIcons[i];
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full rounded-2xl bg-white border border-brand-gold/20 p-6 text-center shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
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
        </div>
      </section>
    </div>
  );
}
