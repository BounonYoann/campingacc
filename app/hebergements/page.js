import Link from "next/link";

export const metadata = {
  title: "Hébergements – Camping Moulin Jacquot | Accolay, Bourgogne",
  description:
    "Découvrez nos mobil-homes, tipis et emplacements en pleine nature à Accolay, Bourgogne. Confort et authenticité pour tous les voyageurs.",
};

const hebergements = [
  {
    title: "Mobil-home Confort",
    subtitle: "L'hébergement tout équipé",
    icon: "🏠",
    capacity: "2 à 6 personnes",
    surface: "24 à 32 m²",
    prix: "À partir de 65€/nuit",
    badge: "Populaire",
    badgeColor: "bg-sage text-warm-white",
    description:
      "Nos mobil-homes offrent tout le confort d'un vrai logement en pleine nature. Cuisinement équipée, salle de bain privative, climatisation et terrasse couverte. Idéal pour les familles qui veulent profiter sans contrainte.",
    equipements: [
      "Cuisine équipée (réfrigérateur, plaques, micro-ondes)",
      "Salle de bain privative avec douche",
      "Climatisation",
      "Terrasse couverte avec salon de jardin",
      "TV et connexion disponible",
      "Literie fournie",
    ],
    gradient: "from-forest to-sage-dark",
  },
  {
    title: "Tipi Authentique",
    subtitle: "L'hébergement insolite",
    icon: "⛺",
    capacity: "2 à 4 personnes",
    surface: "env. 20 m²",
    prix: "À partir de 55€/nuit",
    badge: "Insolite",
    badgeColor: "bg-stone text-warm-white",
    description:
      "Vivez une expérience unique en dormant dans un véritable tipi amérindien. Atmosphère chaleureuse, matelas confortables et vue sur le ciel étoilé. Le tipi est installé dans un espace naturel calme et préservé.",
    equipements: [
      "Matelas et couvertures inclus",
      "Éclairage intérieur",
      "Table et chaises extérieures",
      "Accès aux sanitaires communs",
      "Feu de camp à proximité",
      "Espace privatif arboré",
    ],
    gradient: "from-stone/90 to-forest/80",
  },
  {
    title: "Emplacement Nature",
    subtitle: "La liberté totale",
    icon: "🌿",
    capacity: "Tente / Caravane / Camping-car",
    surface: "80 à 120 m²",
    prix: "À partir de 18€/nuit",
    badge: "Liberté",
    badgeColor: "bg-forest text-warm-white",
    description:
      "Nos emplacements spacieux et ombragés accueillent toutes les configurations : tente, caravane ou camping-car. Herbu et naturel, chaque emplacement est pensé pour vous donner un maximum d'espace et de tranquillité.",
    equipements: [
      "Borne électrique disponible",
      "Accès eau courante à proximité",
      "Terrain plat et herbu",
      "Ombre naturelle",
      "Accès sanitaires communs",
      "Vidange camping-car",
    ],
    gradient: "from-sage-dark to-forest-dark",
  },
];

export default function HebergementsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 bg-gradient-to-br from-forest-dark to-forest overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 70% 30%, #a8c5a0 0%, transparent 50%)`,
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <span className="inline-block text-sage-light text-xs font-semibold tracking-widest uppercase border border-sage-light/40 rounded-full px-4 py-1.5 mb-6">
            Nos hébergements
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-warm-white mb-6">
            Choisissez votre façon de vivre la nature
          </h1>
          <p className="text-cream/75 text-lg leading-relaxed max-w-2xl mx-auto">
            Du mobil-home confortable au tipi insolite, chaque hébergement est une
            invitation à se rapprocher de la nature tout en profitant du confort essentiel.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" className="w-full">
            <path d="M0 40 C480 10 960 0 1440 40 L1440 40 L0 40Z" fill="#f8f4eb" />
          </svg>
        </div>
      </section>

      {/* Hébergements détaillés */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
          {hebergements.map((h, i) => (
            <div
              key={h.title}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? "lg:grid-flow-col-dense" : ""
              }`}
            >
              {/* Visuel */}
              <div className={i % 2 === 1 ? "lg:col-start-2" : ""}>
                <div
                  className={`rounded-2xl bg-gradient-to-br ${h.gradient} aspect-[4/3] flex flex-col items-center justify-center relative shadow-xl`}
                >
                  <span className="text-8xl">{h.icon}</span>
                  <span
                    className={`absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded-full ${h.badgeColor}`}
                  >
                    {h.badge}
                  </span>
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/40 to-transparent rounded-b-2xl">
                    <div className="flex gap-4 text-warm-white text-sm">
                      <span className="flex items-center gap-1.5">
                        <span>👤</span> {h.capacity}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span>📐</span> {h.surface}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contenu */}
              <div className={i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                <span className="text-sage text-xs font-semibold tracking-widest uppercase">
                  {h.subtitle}
                </span>
                <h2 className="text-3xl font-bold text-forest mt-2 mb-4">{h.title}</h2>
                <p className="text-foreground/70 leading-relaxed mb-6">{h.description}</p>

                <h3 className="text-sm font-bold text-forest uppercase tracking-wider mb-3">
                  Équipements inclus
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                  {h.equipements.map((eq) => (
                    <li key={eq} className="flex items-start gap-2 text-sm text-foreground/70">
                      <span className="text-sage mt-0.5 flex-shrink-0">✓</span>
                      {eq}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between pt-6 border-t border-beige-dark">
                  <p className="text-forest font-bold text-xl">{h.prix}</p>
                  <Link
                    href="/contact"
                    className="px-6 py-3 rounded-full bg-sage text-warm-white font-semibold text-sm hover:bg-sage-dark transition-colors"
                  >
                    Réserver
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-forest text-warm-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-4">Besoin d&apos;aide pour choisir ?</h2>
          <p className="text-cream/70 mb-8">
            Notre équipe est disponible pour vous conseiller et vous aider à choisir l&apos;hébergement
            le plus adapté à votre séjour.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-full bg-warm-white text-forest font-bold hover:bg-cream transition-colors"
            >
              Nous contacter
            </Link>
            <Link
              href="/tarifs"
              className="px-8 py-4 rounded-full border border-warm-white/30 text-warm-white font-semibold hover:bg-warm-white/10 transition-colors"
            >
              Voir les tarifs
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
