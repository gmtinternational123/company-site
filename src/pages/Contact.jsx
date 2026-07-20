import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { contactInfo } from "../data/products";
import Reveal from "../components/Reveal";

const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(contactInfo.address)}&output=embed`;

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const text = `Enquiry from ${form.name} (${form.phone}): ${form.message}`;
    window.open(
      `https://wa.me/${contactInfo.phoneHref.replace("+", "")}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
    setSubmitted(true);
  }

  return (
    <div>
      <section className="relative overflow-hidden bg-brand-bg text-brand-cream">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl animate-blob"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:py-14">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="uppercase tracking-widest text-brand-gold-light text-xs sm:text-sm mb-2"
          >
            Get In Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold"
          >
            Contact Us
          </motion.h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:py-16 grid gap-10 lg:grid-cols-2">
        <Reveal direction="right" className="flex flex-col gap-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-brand-bg mb-6">{contactInfo.brandName}</h2>
            <ul className="space-y-4 text-brand-bg/80 text-sm sm:text-base">
              <li>
                <span className="block text-sm text-brand-gold-dark font-semibold">Address</span>
                {contactInfo.address}
              </li>
              <li>
                <span className="block text-sm text-brand-gold-dark font-semibold">Phone</span>
                <a href={`tel:${contactInfo.phoneHref}`} className="hover:underline">{contactInfo.phone}</a>
              </li>
              <li>
                <span className="block text-sm text-brand-gold-dark font-semibold">Instagram</span>
                <a href={contactInfo.instagramUrl} target="_blank" rel="noreferrer" className="hover:underline">
                  {contactInfo.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl overflow-hidden border border-brand-gold/20 shadow-sm h-56 sm:h-64">
            <iframe
              title="GMT International location"
              src={mapSrc}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>

        <Reveal direction="left">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white border border-brand-gold/20 shadow-sm p-6 space-y-4 relative overflow-hidden"
          >
            <div>
              <label className="block text-sm font-semibold text-brand-bg mb-1">Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-brand-gold/30 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-gold transition-shadow"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-bg mb-1">Phone</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-brand-gold/30 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-gold transition-shadow"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-bg mb-1">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                required
                className="w-full rounded-lg border border-brand-gold/30 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-gold transition-shadow"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-full bg-brand-bg text-brand-cream px-6 py-3 font-semibold hover:bg-brand-bg-light transition-colors"
            >
              Send Enquiry on WhatsApp
            </motion.button>

            <AnimatePresence>
              {submitted && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-sm text-brand-gold-dark text-center overflow-hidden"
                >
                  Opening WhatsApp with your enquiry — thanks for reaching out!
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </section>
    </div>
  );
}
