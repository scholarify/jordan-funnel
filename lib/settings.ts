// ============================================================================
// SITE SETTINGS — edit everything here. Nothing else in the codebase should
// need to change when you swap in your real name, number, projects, etc.
// ============================================================================

export const settings = {
  // ---- Identity -----------------------------------------------------------
  name: "Kheambo Jordan",
  role: "Développeur Web & Logiciel",
  location: "Yaoundé, Cameroun",
  tagline: "Je conçois des logiciels rapides et fiables pour les entreprises camerounaises.",
  subTagline:
    "Sites web, applications web et outils sur mesure — design soigné, livraison rapide, conçus pour durer.",
  avatarInitials: "AD",
  startingPrice: "100 000 FCFA",

  // ---- Contact --------------------------------------------------------------
  whatsapp: {
    // Full international format, no spaces, no leading +
    number: "237676828121",
    defaultMessage:
      "Bonjour Achu, j'ai découvert votre portfolio et j'aimerais discuter d'un projet.",
  },
  email: "jordanjuniordjimelykheambo@gmail.com",
  cvUrl: "#", // link to a hosted PDF resume

  socials: [
    { label: "GitHub", href: "https://github.com/jordanjunior22" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "X", href: "https://x.com/" },
  ],

  // ---- Facebook Pixel / Conversions API -----------------------------------
  // Pulled from env so client (NEXT_PUBLIC_FB_PIXEL_ID) and server share the
  // same real ID — set it in .env.local, never hardcode it here.
  // Get this from Meta Events Manager > Data Sources > your Pixel.
  facebookPixelId: process.env.NEXT_PUBLIC_FB_PIXEL_ID ?? "",
  // Optional: server-side Conversions API token, boosts Event Match Quality
  // and pixel score. Only used server-side, never exposed to the client.
  facebookConversionsApiToken: process.env.FB_CONVERSIONS_API_TOKEN ?? "",

  // ---- Stats bar ------------------------------------------------------------
  stats: [
    { value: "30+", label: "Projets livrés" },
    { value: "4", label: "Années d'expérience" },
    { value: "12", label: "Villes desservies" },
    { value: "98%", label: "Clients satisfaits" },
  ],

  // ---- Services ---------------------------------------------------------
  services: [
    {
      title: "Sites web professionnels",
      description:
        "Des sites rapides et pensés mobile d'abord, qui chargent instantanément sur les réseaux camerounais et transforment les visiteurs en clients.",
    },
    {
      title: "Applications web",
      description:
        "Tableaux de bord, systèmes de réservation et outils internes conçus avec Next.js et des architectures modernes et maintenables.",
    },
    {
      title: "E-commerce & paiements",
      description:
        "Boutiques en ligne connectées à MTN MoMo, Orange Money et aux cartes bancaires, pour vendre à n'importe qui, où que ce soit.",
    },
    {
      title: "Maintenance & support",
      description:
        "Mises à jour continues, hébergement et surveillance pour que votre produit tourne pendant que vous vous concentrez sur votre activité.",
    },
  ],

  // ---- Recent projects ------------------------------------------------------
  projects: [
    {
      title: "Shopici",
      description: "Plateforme e-commerce multi-vendeurs avec paiement MoMo.",
      tag: "E-commerce",
      year: "2026",
      url: "https://shopici.shop",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFt2_NurvPZWSe64a0h5gJElVajhxd-zZ0m2zVm9uylSeRyn7pBA64pzN-&s=10",
    },
    {
      title: "Jolomi",
      description: "Plateforme e-commerce multi-vendeurs avec intégration Paystack.",
      tag: "E-commerce",
      year: "2025",
      url: "https://jolomi.shop",
      image:
        "https://esgtrends.pl/wp-content/uploads/2024/11/ecommerce.jpg",
    },
    {
      title: "Scholarify",
      description: "Système révolutionnaire de gestion scolaire | Plateforme éducative complète",
      tag: "Dashboard",
      year: "2024",
      url: "https://scholarifyltd.com",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe8nxth7NGX-ef-0XPdqFGfzhXHOyX5OwggeDHs6pkenzQKZJ-tltss-Fp&s=10",
    },
    {
      title: "Clark Construction",
      description: "Site web pour une entreprise de construction",
      tag: "Web App",
      year: "2024",
      url: "https://www.clarkconstruction.com/",
      image:
        "https://a-us.storyblok.com/f/1005140/1000x667/aa7b8975e9/u-s-construction-companies.jpeg",
    },
  ],

  // ---- Testimonials -----------------------------------------------------
  testimonials: [
    {
      quote:
        "Achu a livré notre plateforme deux semaines en avance et elle n'est jamais tombée en panne depuis le lancement.",
      name: "Ngwa Patience",
      title: "Fondatrice, Marché Douala",
    },
    {
      quote:
        "Enfin un développeur qui comprend que notre connexion internet n'est pas toujours rapide. Le site fonctionne, tout simplement.",
      name: "Dr. Fon Emmanuel",
      title: "Directeur, ClinicFlow",
    },
    {
      quote: "Communication claire, tarifs justes, code excellent. Je recommande vivement.",
      name: "Ebune Marcel",
      title: "Responsable des opérations, PayTrack",
    },
  ],

  // ---- Process ------------------------------------------------------------
  process: [
    { step: "Appel découverte", detail: "15 minutes sur WhatsApp pour cadrer votre projet." },
    { step: "Proposition & devis", detail: "Tarifs clairs, sans surprise, sous 48 heures." },
    { step: "Développement & suivi", detail: "Points hebdomadaires pendant que votre produit prend forme." },
    { step: "Lancement & support", detail: "Vous passez en ligne avec un plan pour la suite." },
  ],
} as const;

export type Project = (typeof settings.projects)[number];