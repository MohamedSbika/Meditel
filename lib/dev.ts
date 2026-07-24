export type DevOffer = {
  code: string;
  image: string;
};

/** L'ordre suit celui de `dev.offres` dans les dictionnaires. */
export const devOffers: DevOffer[] = [
  { code: "DEV_01", image: "/images/dev/web.jpg" },
  { code: "DEV_02", image: "/images/dev/mobile.jpg" },
  { code: "DEV_03", image: "/images/dev/outils.jpg" },
];
