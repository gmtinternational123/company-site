import hotStampingFoilsImg from "../assets/products/hot-stamping-foils.jpg";
import digitalFoilsImg from "../assets/products/digital-foils.jpg";
import uvFoilsImg from "../assets/products/uv-foils.jpg";
import siliconeRubberRollerImg from "../assets/products/silicone-rubber-roller.jpg";
import siliconeRubberSheetImg from "../assets/products/silicone-rubber-sheet.jpg";

export const categories = [
  {
    id: "stamping-foils",
    name: "Stamping Foils",
    tagline: "Hot, cold, digital and UV foils for premium print finishes.",
    items: [
      {
        name: "Hot Stamping Foils",
        image: hotStampingFoilsImg,
        description:
          "High-gloss hot foils in gold, silver and a full range of colors for premium branding, packaging and print finishing.",
      },
      {
        name: "Cold Foils",
        swatch: "linear-gradient(135deg, #e2e8f0 0%, #94a3b8 45%, #475569 100%)",
        description:
          "Foils designed for cold-foil transfer, suited to high-speed inline embellishment on labels and cartons.",
      },
      {
        name: "Digital Foils",
        image: digitalFoilsImg,
        description:
          "Foils engineered for digital foiling systems, delivering sharp, consistent metallic and pigment finishes.",
      },
      {
        name: "UV Foils",
        image: uvFoilsImg,
        description:
          "UV-curable foils suited for spot-UV and cold-foil applications across labels, cartons and commercial print.",
      },
    ],
  },
  {
    id: "inks",
    name: "Printing Inks",
    tagline: "UV and water-based inks for consistent, vibrant print quality.",
    items: [
      {
        name: "UV Inks",
        swatch: "linear-gradient(135deg, #f43f5e 0%, #a855f7 50%, #06b6d4 100%)",
        description: "Fast-curing UV inks formulated for sharp, vibrant results across a wide range of substrates.",
      },
      {
        name: "Water-Based Inks",
        swatch: "linear-gradient(135deg, #7dd3fc 0%, #0ea5e9 55%, #0369a1 100%)",
        description: "Water-based inks suited to packaging and commercial print applications.",
      },
    ],
  },
  {
    id: "varnishes",
    name: "Varnishes",
    tagline: "Protective and decorative coatings for finished print work.",
    items: [
      {
        name: "UV Varnishes",
        swatch: "linear-gradient(135deg, #fef3c7 0%, #d4af6a 55%, #a97e33 100%)",
        description: "UV-curable varnishes for a high-gloss or matte protective finish on printed surfaces.",
      },
      {
        name: "Water-Based Varnishes",
        swatch: "linear-gradient(135deg, #e7e5e4 0%, #a8a29e 55%, #78716c 100%)",
        description: "Water-based varnishes offering a durable, low-odor protective coating for print finishing.",
      },
    ],
  },
  {
    id: "uv-ir-lamps",
    name: "UV & IR Lamps",
    tagline: "Curing and drying lamps built for foiling and printing lines.",
    items: [
      {
        name: "UV Curing Lamps",
        swatch: "linear-gradient(135deg, #ddd6fe 0%, #8b5cf6 55%, #4c1d95 100%)",
        description: "UV lamps for fast, reliable curing of inks, varnishes and coatings on press.",
      },
      {
        name: "IR Drying Lamps",
        swatch: "linear-gradient(135deg, #fed7aa 0%, #f97316 55%, #9a3412 100%)",
        description: "Infrared lamps for efficient drying in high-speed printing and finishing lines.",
      },
    ],
  },
  {
    id: "silicone-rubber",
    name: "Silicone Rubber Products",
    tagline: "Rollers and sheets built for foiling and stamping equipment.",
    items: [
      {
        name: "Silicone Rubber Roller",
        image: siliconeRubberRollerImg,
        description: "Precision silicone rubber rollers built for durability and even pressure in foiling and stamping lines.",
      },
      {
        name: "Silicone Rubber Sheet",
        image: siliconeRubberSheetImg,
        description: "Heat-resistant silicone rubber sheets for stamping pads and die-cutting applications.",
      },
    ],
  },
];

export const products = categories.flatMap((category) => category.items);

export const valueProps = [
  {
    title: "Premium Quality",
    description: "Materials sourced and tested to meet consistent print and packaging industry standards.",
  },
  {
    title: "Bulk Order Ready",
    description: "Stocked and equipped to fulfill bulk orders with competitive, straightforward pricing.",
  },
  {
    title: "Reliable Dispatch",
    description: "Orders processed and shipped from our Delhi facility with dependable turnaround times.",
  },
];

export const contactInfo = {
  businessName: "Goswami Traders",
  brandName: "GMT International",
  address: "I-105, Sector-4, Bawana Industrial Area, Delhi-110039",
  phone: "+91 8700467503",
  phoneHref: "+918700467503",
  instagramHandle: "@gmtinternational_official",
  instagramUrl: "https://www.instagram.com/gmtinternational_official",
};
