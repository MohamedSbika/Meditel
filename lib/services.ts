export type ServiceCode =
  | "SEC_01_DATA"
  | "SEC_02_TELCO"
  | "SEC_03_CCTV"
  | "SEC_04_WEB"
  | "SEC_05_IT";

export type ServiceVisual = {
  /** Vue large du domaine — traitée en duotone navy dans le carrousel. */
  image: string;
};

/** Une vue par domaine. L'ordre suit `services.items` des dictionnaires. */
export const serviceVisuals: Record<ServiceCode, ServiceVisual> = {
  SEC_01_DATA: { image: "/images/domaines/cablage.jpg" },
  SEC_02_TELCO: { image: "/images/domaines/telecom.jpg" },
  SEC_03_CCTV: { image: "/images/domaines/videosurveillance.jpg" },
  SEC_04_WEB: { image: "/images/dev/web.jpg" },
  SEC_05_IT: { image: "/images/dev/outils.jpg" },
};

export const isServiceCode = (value: string): value is ServiceCode =>
  value in serviceVisuals;
