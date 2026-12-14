export type RateItem = {
  name: string;
  price: string;
  note?: string;
};

export type RateSection = {
  title: string;
  items: RateItem[];
};

export const toniRateCard: RateSection[] = [
  {
    title: "Haircut & Styling",
    items: [
      { name: "Creative Director - Men's Cut", price: "₹999" },
      { name: "Senior Stylist - Men's Cut", price: "₹699" },
      { name: "Kids Haircut", price: "₹299" },
      { name: "Creative Director - Women's Cut", price: "₹1,499" },
      { name: "Senior Stylist - Women's Cut", price: "₹899" },
      { name: "Kids Haircut", price: "₹599" },
      { name: "Fringe Cut", price: "₹499" },
    ],
  },
  {
    title: "Wash & Blow Dry",
    items: [
      { name: "Wash and Blast Dry", price: "₹699" },
      { name: "Straight Blow Dry", price: "₹899" },
      { name: "In Curl / Out Curl", price: "₹1,199" },
      { name: "Extra Long Blow Dry", price: "₹1,299" },
      { name: "Ironing - Shoulder Length", price: "₹1,499" },
      { name: "Ironing - Extra Long", price: "₹1,899" },
    ],
  },
  {
    title: "Colour Services",
    items: [
      { name: "Tint Re-growth", price: "₹1,999" },
      { name: "Global Colour - Men", price: "₹1,999" },
      { name: "Global Colour - Women", price: "₹3,999 onwards" },
      { name: "Men's Cap Highlights", price: "₹3,999" },
      { name: "Highlights - Full Head", price: "₹6,999 onwards" },
      { name: "Highlights - Half Head", price: "₹4,999 onwards" },
      { name: "T-Section", price: "₹2,499" },
      { name: "Colour Change / Correction", price: "₹7,999" },
      { name: "Advance Colour Technique", price: "₹7,999 onwards" },
    ],
  },
  {
    title: "Hair Treatment",
    items: [
      { name: "Shea Hair Retention - Men's", price: "₹1,999" },
      { name: "Shea Hair Retention - Women's", price: "₹2,499" },
      { name: "Hair Curl Treatment - Men's", price: "₹1,999" },
      { name: "Hair Curl Treatment - Women's", price: "₹2,499" },
      { name: "WellaPlex Care Spa", price: "₹2,999 – ₹3,999" },
      { name: "Sebastian Professional Treatment", price: "₹1,999 – ₹3,499" },
      { name: "Cysteine / Keratin - Up to Neck", price: "₹5,999" },
      { name: "Cysteine / Keratin - Shoulder", price: "₹7,999" },
      { name: "Cysteine / Keratin - Below Shoulder", price: "₹9,999" },
      { name: "Cysteine / Keratin - Up to Waist", price: "₹12,999" },
    ],
  },
  {
    title: "Makeup & Bridal",
    items: [
      { name: "Party Makeup - H.D.", price: "₹2,999" },
      { name: "Party Makeup - Ultra H.D.", price: "₹4,999" },
      { name: "Engagement Makeup - H.D.", price: "₹5,999" },
      { name: "Engagement Makeup - Ultra H.D.", price: "₹6,999" },
      { name: "Bridal Makeup - H.D.", price: "₹13,999" },
      { name: "Bridal Makeup - Ultra H.D.", price: "₹16,999" },
      { name: "Reception Makeup - H.D.", price: "₹11,999" },
      { name: "Basic Hairstyle", price: "₹1,299" },
      { name: "Advanced Hairstyle", price: "₹2,199" },
      { name: "Saree Draping", price: "₹699" },
    ],
  },
];

export const chakraRateCard: RateSection[] = [
  {
    title: "Reflexology",
    items: [
      { name: "Foot Massage", price: "₹999", note: "30 mins" },
      { name: "Foot Massage", price: "₹1,799", note: "60 mins" },
      { name: "Shoulder & Back Massage", price: "₹999", note: "30 mins" },
      { name: "Shoulder & Back Massage", price: "₹1,799", note: "60 mins" },
      { name: "Head Oil Massage - Men", price: "₹999", note: "30 mins" },
      { name: "Head Oil Massage - Women", price: "₹1,299", note: "30 mins" },
    ],
  },
  {
    title: "Scrubs & Spa",
    items: [
      { name: "Chakra Herbal Scrub", price: "₹999" },
      { name: "Full Body Scrub", price: "₹3,499", note: "Additional service" },
    ],
  },
  {
    title: "Therapies & Massage",
    items: [
      { name: "Swedish Therapy", price: "₹2,499", note: "60 mins" },
      { name: "Swedish Therapy", price: "₹2,999", note: "90 mins" },
      { name: "Balinese Therapy", price: "₹2,699", note: "60 mins" },
      { name: "Balinese Therapy", price: "₹3,099", note: "90 mins" },
      { name: "Deep Tissue Therapy", price: "₹2,699", note: "60 mins" },
      { name: "Deep Tissue Therapy", price: "₹3,099", note: "90 mins" },
      { name: "Korean Hairspa", price: "₹3,499" },
    ],
  },
  {
    title: "Facials & Skin",
    items: [
      { name: "Dermalogica Clean Up Ritual", price: "₹2,799" },
      { name: "Pro Hydrating Facial", price: "₹3,799" },
      { name: "Pro Clear Facial", price: "₹3,799" },
      { name: "Pro Calm Facial", price: "₹3,799" },
      { name: "Pro Bright Treatment", price: "₹4,499" },
      { name: "Pro Age Smart Treatment", price: "₹4,999" },
    ],
  },
  {
    title: "Skeyndor",
    items: [
      { name: "Under Eye Treatment", price: "₹2,199" },
      { name: "Clean Up Ritual", price: "₹3,299" },
      { name: "Hydration Ritual", price: "₹4,499" },
      { name: "Pure Defence Facial", price: "₹4,499" },
      { name: "Power Retinol Treatment", price: "₹5,999" },
      { name: "Clear Balance Treatment", price: "₹5,999" },
      { name: "Aquatherm Treatment", price: "₹6,499" },
      { name: "Power Oxygen Treatment", price: "₹6,499" },
      { name: "Corrective Treatment", price: "₹9,999" },
    ],
  },
  {
    title: "Manicure & Pedicure",
    items: [
      { name: "Deluxe Manicure", price: "₹999" },
      { name: "Candle Manicure", price: "₹1,299" },
      { name: "Classic Manicure", price: "₹1,499" },
      { name: "Luxury Manicure", price: "₹1,599" },
      { name: "Deluxe Pedicure", price: "₹1,299" },
      { name: "Candle Pedicure", price: "₹1,599" },
      { name: "Classic Pedicure", price: "₹1,799" },
      { name: "Icecream Pedicure", price: "₹2,499" },
      { name: "Luxury Pedicure", price: "₹1,999" },
    ],
  },
  {
    title: "Waxing",
    items: [
      { name: "Upper Lip", price: "₹149 – ₹274" },
      { name: "Underarms", price: "₹499 – ₹749" },
      { name: "Full Arms", price: "₹999 – ₹1,199" },
      { name: "Half Legs", price: "₹799 – ₹999" },
      { name: "Full Legs", price: "₹1,199 – ₹1,449" },
      { name: "Full Body (Without Bikini)", price: "₹4,249 – ₹5,249" },
      { name: "Full Body (With Bikini)", price: "₹5,249 – ₹6,699" },
    ],
  },
];
