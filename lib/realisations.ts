export type Realisation = {
  ref: string;
  domaine: string;
  titre: string;
  contexte: string;
  intervention: string;
  resultat: string;
  images: { src: string; alt: string }[];
};

export const realisations: Realisation[] = [
  {
    ref: "REA_01",
    domaine: "Câblage structuré",
    titre: "Local technique — baie de brassage et câblage cuivre",
    contexte:
      "Création du réseau informatique d'un site tertiaire : tirage des liens cuivre depuis les postes de travail jusqu'au local technique.",
    intervention:
      "Montage de la baie, tirage et lovage des câbles cuivre, raccordement des panneaux de brassage, habillage des liens, repérage et étiquetage de chaque port.",
    resultat:
      "Une baie rangée et documentée : chaque prise du plateau correspond à un port identifié, testé en continuité avant mise en service.",
    images: [
      {
        src: "/images/chantiers/cablage-rack-chantier.jpg",
        alt: "Techniciens MEDITEL raccordant les câbles cuivre bleus sur une baie réseau en cours d'installation",
      },
      {
        src: "/images/chantiers/baie-panneaux-brassage.jpg",
        alt: "Baie de brassage terminée : panneaux raccordés, liens habillés et étiquetés, équipements actifs en place",
      },
    ],
  },
  {
    ref: "REA_02",
    domaine: "Salle informatique",
    titre: "Salle serveurs — baie réseau et baie serveurs",
    contexte:
      "Aménagement d'une salle informatique d'entreprise regroupant la distribution réseau du bâtiment et les serveurs de production.",
    intervention:
      "Installation des baies 42U, brassage des panneaux cuivre, intégration des équipements actifs et des serveurs, reprise et habillage du câblage existant.",
    resultat:
      "Une salle structurée : la baie réseau dessert l'ensemble du bâtiment, la baie serveurs héberge la production — chaque lien reste traçable.",
    images: [
      {
        src: "/images/chantiers/salle-serveurs.jpg",
        alt: "Salle informatique : baie de brassage réseau et baie serveurs installées côte à côte",
      },
      {
        src: "/images/chantiers/baie-brassage-cisco.jpg",
        alt: "Détail du brassage : cordons cuivre peignés sur les panneaux, routeur et équipements actifs raccordés",
      },
    ],
  },
  {
    ref: "REA_03",
    domaine: "Petit tertiaire",
    titre: "Agence — coffret mural 9U prêt à l'emploi",
    contexte:
      "Équipement réseau d'une agence de petite surface, sans local technique dédié.",
    intervention:
      "Pose d'un coffret mural 9U : panneau de brassage, switch, enregistreur de vidéosurveillance, bandeau d'alimentation et point d'accès Wi-Fi, brassage repéré par code couleur.",
    resultat:
      "Toute l'infrastructure de l'agence tient dans un coffret compact, alimenté et ventilé, prêt pour la maintenance.",
    images: [
      {
        src: "/images/chantiers/coffret-mural.jpg",
        alt: "Coffret mural 9U équipé : panneau de brassage, switch D-Link, enregistreur et bandeau d'alimentation",
      },
    ],
  },
];
