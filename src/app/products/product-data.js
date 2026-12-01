import ScotchYellowish from "../../assets/images/products/Scotch Tape - Super Yellowish.webp";
import ScotchClearBrown from "../../assets/images/products/Scotch Tape - Clear OR Brown.webp";
import FoamTape from "../../assets/images/products/Double Sided - Foam Tape.webp";
import TissueTape from "../../assets/images/products/Double Sided - Tissue Tape.webp";
import MaskingTape from "../../assets/images/products/Masking Tape.webp";
import StretchFilm from "../../assets/images/products/Stretch Film Roll.webp";

export const productCards = [
  {
    name: "Scotch Tape | Super Yellowish",
    description: "Strong and reliable tape for cartons, boxes and general packing.",
    image: ScotchYellowish,
    slug: "scotch-packing-tape",
  },
  {
    name: "Scotch Tape | Clear / Brown",
    description: "General purpose packing tape for home, shop and business use.",
    image: ScotchClearBrown,
    slug: "scotch-packing-tape",
  },
  {
    name: "Double Sided Foam Tape",
    description: "Strong double sided tape with foam for mounting and fixing.",
    image: FoamTape,
    slug: "double-sided-foam-tape",
  },
  {
    name: "Double Sided Tissue Tape",
    description: "Thin and strong tape for clean and neat bonding.",
    image: TissueTape,
    slug: "double-sided-tissue-tape",
  },
  {
    name: "Masking Tape",
    description: "Ideal for painting, labeling and light packing work.",
    image: MaskingTape,
    slug: "masking-tape",
  },
  {
    name: "Stretch Film Roll",
    description: "Strong stretch film for wrapping and securing products.",
    image: StretchFilm,
    slug: "stretch-film-roll",
  },
];

export const productPages = {
  "scotch-packing-tape": {
    slug: "scotch-packing-tape",
    name: "Scotch Packing Tape",
    title: "Scotch Packing Tape Supplier in Karachi | Sindh Stationers",
    description:
      "Ask Sindh Stationers in Karachi about Scotch packing tape in Super Yellowish, Clear and Brown options. Check current prices and available sizes on WhatsApp.",
    image: ScotchYellowish,
    imageAlt: "Scotch packing tape in Super Yellowish, Clear and Brown options",
    intro:
      "Sindh Stationers supplies Scotch packing tape in Super Yellowish, Clear and Brown options. It is used for sealing cartons and boxes for packing.",
    uses: "For everyday packing at home, in shops, offices, and businesses.",
    variants: "Super Yellowish, Clear and Brown options are listed. Ask us about current sizes and availability.",
    related: ["double-sided-foam-tape", "masking-tape", "stretch-film-roll"],
  },
  "double-sided-foam-tape": {
    slug: "double-sided-foam-tape",
    name: "Double Sided Foam Tape",
    title: "Double Sided Foam Tape in Karachi | Sindh Stationers",
    description:
      "Find double sided foam tape from Sindh Stationers in Karachi for mounting and fixing. Contact us on WhatsApp for current prices and available sizes.",
    image: FoamTape,
    imageAlt: "Double sided foam tape supplied by Sindh Stationers",
    intro:
      "Double sided foam tape has adhesive on both sides with a foam layer. Sindh Stationers supplies it for mounting and fixing tasks.",
    uses: "For mounting and fixing where double sided foam tape is suitable.",
    variants: "Ask us on WhatsApp about current sizes and availability.",
    related: ["double-sided-tissue-tape", "scotch-packing-tape", "masking-tape"],
  },
  "double-sided-tissue-tape": {
    slug: "double-sided-tissue-tape",
    name: "Double Sided Tissue Tape",
    title: "Double Sided Tissue Tape in Karachi | Sindh Stationers",
    description:
      "Ask Sindh Stationers in Karachi about double sided tissue tape for neat bonding. Contact us on WhatsApp for current prices and available sizes.",
    image: TissueTape,
    imageAlt: "Double sided tissue tape supplied by Sindh Stationers",
    intro:
      "Double sided tissue tape is a thin tape with adhesive on both sides. Sindh Stationers supplies it for neat bonding.",
    uses: "For bonding tasks where a thin, double sided tape is suitable.",
    variants: "Ask us on WhatsApp about current sizes and availability.",
    related: ["double-sided-foam-tape", "masking-tape", "scotch-packing-tape"],
  },
  "masking-tape": {
    slug: "masking-tape",
    name: "Masking Tape",
    title: "Masking Tape Supplier in Karachi | Sindh Stationers",
    description:
      "Buy masking tape from Sindh Stationers in Karachi for painting, labeling and light packing. Ask on WhatsApp for current prices and available sizes.",
    image: MaskingTape,
    imageAlt: "Masking tape supplied by Sindh Stationers",
    intro:
      "Sindh Stationers supplies masking tape for painting, labeling and light packing work.",
    uses: "For painting, labeling and light packing work.",
    variants: "Ask us on WhatsApp about current sizes and availability.",
    related: ["double-sided-tissue-tape", "scotch-packing-tape", "stretch-film-roll"],
  },
  "stretch-film-roll": {
    slug: "stretch-film-roll",
    name: "Stretch Film Roll",
    title: "Stretch Film Roll Supplier in Karachi | Sindh Stationers",
    description:
      "Find stretch film rolls from Sindh Stationers in Karachi for wrapping and securing products. Ask on WhatsApp for current prices and available sizes.",
    image: StretchFilm,
    imageAlt: "Stretch film roll supplied by Sindh Stationers",
    intro:
      "Stretch film is used to wrap and secure products. Sindh Stationers supplies stretch film rolls in Karachi.",
    uses: "For wrapping and securing products during packing.",
    variants: "Ask us on WhatsApp about current sizes and availability.",
    related: ["scotch-packing-tape", "masking-tape", "double-sided-foam-tape"],
  },
};

export const productSlugs = Object.keys(productPages);
