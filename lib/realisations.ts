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
    domaine: "Distribution électrique tertiaire",
    titre: "Plateau de bureaux — colonnes techniques et chemins de câbles",
    contexte:
      "Rénovation d'un plateau de bureaux en open space, sans cloisons porteuses pour distribuer l'énergie et les réseaux jusqu'aux postes de travail.",
    intervention:
      "Pose de chemins de câbles en faux-plafond, installation de colonnes techniques modulaires sol-plafond, distribution courant fort et courant faible, éclairage tertiaire.",
    resultat:
      "Chaque zone de travail est alimentée par une colonne dédiée, sans saignées ni goulottes murales. La distribution reste accessible et réagencable avec le mobilier.",
    images: [
      {
        src: "/images/chantiers/plateau-colonnes.jpg",
        alt: "Plateau de bureaux en rénovation : chemins de câbles en faux-plafond et colonnes techniques en cours de pose",
      },
      {
        src: "/images/chantiers/colonnes-installees.jpg",
        alt: "Rangée de colonnes techniques modulaires installées sol-plafond sur un plateau de bureaux",
      },
      {
        src: "/images/chantiers/colonne-prises.jpg",
        alt: "Détail d'une colonne technique : prises intégrées avec repérage des circuits",
      },
    ],
  },
  {
    ref: "REA_02",
    domaine: "Câblage structuré",
    titre: "Local technique — baie de brassage et câblage cuivre",
    contexte:
      "Création d'un local technique pour centraliser le réseau informatique d'un site tertiaire.",
    intervention:
      "Installation d'une baie de brassage, montée de câbles cuivre sur chemin de câbles vertical, raccordement des panneaux de brassage, repérage et étiquetage de chaque lien.",
    resultat:
      "Une baie rangée et documentée : chaque prise du plateau correspond à un port identifié, testé en continuité avant mise en service.",
    images: [
      {
        src: "/images/chantiers/baie-brassage.jpg",
        alt: "Technicien raccordant les câbles cuivre bleus sur les panneaux de brassage d'une baie réseau",
      },
      {
        src: "/images/chantiers/montee-cables.jpg",
        alt: "Montée de câbles cuivre en chemin de câbles vertical arrivant sur la baie de brassage",
      },
      {
        src: "/images/chantiers/baie-cablage.jpg",
        alt: "Raccordement du câblage structuré à l'intérieur de la baie de brassage",
      },
    ],
  },
  {
    ref: "REA_03",
    domaine: "Aménagement de plateaux",
    titre: "Postes de travail — câblage intégré au mobilier",
    contexte:
      "Équipement d'un plateau en postes de travail groupés, avec alimentation électrique et réseau ramenées à chaque poste.",
    intervention:
      "Implantation du mobilier, passage des câbles en colonnes et passe-câbles intégrés, éclairage des zones de travail, coordination avec les lots climatisation.",
    resultat:
      "Un plateau livré prêt à l'emploi : postes alimentés et connectés, aucun câble apparent au sol.",
    images: [
      {
        src: "/images/chantiers/postes-travail.jpg",
        alt: "Postes de travail groupés en cours d'installation avec colonnes d'alimentation intégrées",
      },
      {
        src: "/images/chantiers/postes-livraison.jpg",
        alt: "Rangées de postes de travail câblés avant livraison du plateau",
      },
      {
        src: "/images/chantiers/plateau-livre.jpg",
        alt: "Plateau livré : postes de travail, éclairage tertiaire et climatisation en service",
      },
    ],
  },
];
