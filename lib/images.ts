/**
 * Centralised image references.
 *
 * Current editorial photography is sourced from Unsplash and used under the
 * Unsplash License. To swap in original salon photography, replace the `src`
 * values below with files in /public — nothing else changes.
 * Remote hosts must be allowed in next.config.ts → images.remotePatterns.
 */

const u = (id: string, w = 1800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;

export type SiteImage = {
  src: string;
  alt: string;
  /** CSS object-position for art direction. */
  position?: string;
};

export const images = {
  hero: {
    src: u("1619218533116-f050e7d91d91", 2400),
    alt: "Woman in a black coat running her hands through her styled hair",
    position: "50% 30%",
  },
  intro: {
    src: u("1634449571010-02389ed0f9b0", 1800),
    alt: "Stylist cutting a client's hair in a professional salon",
    position: "50% 40%",
  },
  chakraSpa: {
    src: u("1544161515-4ab6ce6db874", 1800),
    alt: "Spa therapist pouring massage oil into a client's hand",
    position: "50% 45%",
  },
  spaMassage: {
    src: u("1519823551278-64ac92734fb1", 2000),
    alt: "Therapist giving a calming back massage",
    position: "50% 50%",
  },
  spaRitual: {
    src: u("1540555700478-4be289fbecef", 1600),
    alt: "Spa towel, candle and botanical products set out for a treatment",
    position: "50% 50%",
  },
  spaFacial: {
    src: u("1616394584738-fc6e612e71b9", 1800),
    alt: "Client receiving a facial treatment",
    position: "50% 45%",
  },
  spaNails: {
    src: u("1604654894610-df63bc536371", 1600),
    alt: "Close-up of a polished manicure with dark nail art",
    position: "50% 50%",
  },
  salonSpace: {
    src: u("1560066984-138dadb4c035", 1800),
    alt: "Contemporary salon chairs and styling stations",
    position: "50% 50%",
  },
  hairPortrait: {
    src: u("1522337360788-8b13dee7a37e", 1800),
    alt: "Long, healthy brunette hair shown from behind",
    position: "50% 42%",
  },

  serviceCut: {
    src: u("1634480258143-ffb5e6df0029", 1600),
    alt: "Hairdresser cutting a client's hair in front of a mirror",
  },
  serviceColour: {
    src: u("1560869713-bf165a9cfac1", 1600),
    alt: "Close-up of luminous blonde hair colour",
  },
  serviceTreatment: {
    src: u("1470259078422-826894b933aa", 1400),
    alt: "Woman with healthy, glossy hair moving in motion",
  },
  serviceSpa: {
    src: u("1580618672591-eb180b1a973f", 1400),
    alt: "Hairstylist blow-drying a client's hair with a round brush",
  },
  serviceSmoothening: {
    src: u("1560879311-6e94c5c61500", 1400),
    alt: "Sleek, smooth blonde hair",
  },
  serviceBridal: {
    src: u("1774660810725-fb04e002003d", 1600),
    alt: "Hairstylist creating an updo for a seated client",
  },
  serviceMens: {
    src: u("1605497788044-5a32c7078486", 1800),
    alt: "Barber blow-drying a man's hair in a salon",
    position: "50% 35%",
  },

  gallery: [
    {
      src: u("1522337360788-8b13dee7a37e", 1800),
      alt: "Long, healthy brunette hair shown from behind",
      position: "50% 42%",
    },
    {
      src: u("1629397685944-7073f5589754", 1400),
      alt: "Hairstylist curling a client's hair with a curling iron",
    },
    {
      src: u("1707720531504-ce087725861a", 1400),
      alt: "Stylist cutting hair with scissors",
    },
    {
      src: u("1672788694268-ecc234591d31", 1600),
      alt: "Client having her hair styled by a hairdresser",
    },
    {
      src: u("1560066984-138dadb4c035", 2000),
      alt: "Contemporary salon chairs and styling stations",
      position: "50% 50%",
    },
  ] satisfies SiteImage[],

  spaGallery: [
    {
      src: u("1519823551278-64ac92734fb1", 2000),
      alt: "Therapist giving a calming back massage",
      position: "50% 50%",
    },
    {
      src: u("1616394584738-fc6e612e71b9", 1800),
      alt: "Client receiving a facial treatment",
      position: "50% 45%",
    },
    {
      src: u("1604654894610-df63bc536371", 1600),
      alt: "Close-up of a polished manicure with dark nail art",
      position: "50% 50%",
    },
  ] satisfies SiteImage[],

  cta: {
    src: u("1773904215697-e6c21fc27ac2", 2000),
    alt: "Luxurious barber chairs and sinks in a dimly lit salon",
  },
} as const;

export type ImageKey = keyof typeof images;
