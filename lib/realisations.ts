export type RealisationRef = "REA_01" | "REA_02" | "REA_03";

export type Realisation = {
  ref: RealisationRef;
  images: string[];
};

export const realisations: Realisation[] = [
  {
    ref: "REA_01",
    images: [
      "/images/chantiers/cablage-rack-chantier.jpg",
      "/images/chantiers/baie-panneaux-brassage.jpg",
    ],
  },
  {
    ref: "REA_02",
    images: [
      "/images/chantiers/salle-serveurs.jpg",
      "/images/chantiers/baie-brassage-cisco.jpg",
    ],
  },
  {
    ref: "REA_03",
    images: ["/images/chantiers/coffret-mural.jpg"],
  },
];
