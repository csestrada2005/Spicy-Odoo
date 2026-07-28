// All image assets live in /public/assets/. Replace files there; do not change keys.

const base = "/assets";
const products = "/assets/products";

export const ASSETS = {
  // Brand assets — drop the original PNGs into /public/assets/ with these names.
  logoNeon: `${base}/logo-spic-neon.png`,
  heroHandBag: `${base}/chica-gomitas.png`,
  guyEating: `${base}/boca-abierta-horizontal.png`,
  orgulloText: `${base}/orgullo-text.png`,
  bags: {
    // Framed bag renders fall back to the same-flavor product PNG.
    freshLemon: `${products}/fresh-lemon.png`,
    pinaColada: `${products}/pina-colada.png`,
    cherryLemon: `${products}/cherry-lemon.png`,
    strawMelon: `${products}/strawmelon.png`,
    // No same-flavor product PNG exists — drop the original framed render here.
    mangoPasion: `${base}/bag-mango-pasion-framed-transparent.png`,
    freshTangerine: `${products}/fresh-tangerine.png`,
    pinkLemonade: `${products}/pink-lemonade.png`,
    mixedBerries: `${products}/mixed-berries.png`,
  },
  chilePatternBlack: `${base}/chile-pattern-black.png`,
};

export const SHOPIFY_CART_URL = "";
