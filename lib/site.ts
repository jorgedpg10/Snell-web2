export const site = {
  name: "Snell",
  url: "https://snell.com.ec",
  tagline: "Software desde otra óptica",
  title: "Snell | Desarrollo de software a la medida en Guayaquil, Ecuador",
  description:
    "Snell es una empresa especialista en desarrollo de software a la medida en Guayaquil, Ecuador. Creamos apps iOS, Android y Web con Scrum, pruebas automatizadas y CI/CD.",
  email: "contacto@snell.com.ec",
  phone: "+593 991 273 373",
  phoneHref: "tel:+593991273373",
  whatsapp: "https://wa.me/593991273373",
  city: "Guayaquil",
  region: "Guayas",
  country: "EC",
  countryName: "Ecuador",
  locale: "es_EC",
};

export const nav = [
  { href: "#soluciones", label: "Soluciones" },
  { href: "#valores", label: "Valores" },
  { href: "#metodologia", label: "Metodología" },
  { href: "#contacto", label: "Contacto" },
];

export const soluciones = [
  {
    icon: "ios",
    title: "Apps iOS",
    text: "Aplicaciones móviles nativas para iPhone y iPad, con alto rendimiento y una experiencia premium.",
  },
  {
    icon: "android",
    title: "Apps Android",
    text: "Desarrollo móvil optimizado para la amplia variedad de dispositivos Android.",
  },
  {
    icon: "web",
    title: "Apps Web",
    text: "Aplicaciones web modernas, escalables y 100% responsivas.",
  },
] as const;

export const metodologia = [
  {
    icon: "scrum",
    title: "Scrum",
    text: "Somos expertos en aplicar Scrum de forma rigurosa y efectiva en cada proyecto.",
  },
  {
    icon: "tests",
    title: "Pruebas Automatizadas",
    text: "Pruebas unitarias, de integración y E2E que garantizan calidad y estabilidad.",
  },
  {
    icon: "cicd",
    title: "CI/CD",
    text: "Pipelines profesionales que aceleran las entregas y minimizan los errores.",
  },
] as const;
