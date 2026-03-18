import Link from "next/link";

export const metadata = {
  title: "Services – Camping Moulin Jacquot | Accolay, Bourgogne",
  description:
    "Snack, dépôt de pain, sanitaires, laverie, accès rivière… Tous les services du Camping Moulin Jacquot pour un séjour confortable en Bourgogne.",
};

const servicesMain = [
  {
    icon: "🥐",
    title: "Snack & Dépôt de pain",
    desc: "Commandez votre pain la veille et retrouvez-le frais chaque matin à la réception. Notre snack propose aussi des boissons fraîches, glaces et collations pour toute la famille.",
    detail: ["Pain et viennoiseries frais", "Boissons et glaces", "Commande la veille", "Ouvert en saison"],
  },
  {
    icon: "🚿",
    title: "Sanitaires modernes",
    desc: "Nos blocs sanitaires sont modernes, proprement entretenus et dotés de douches chaudes gratuites. Nettoyage plusieurs fois par jour pour votre confort.",
    detail: ["Douches chaudes gratuites", "Cabines individuelles", "Lavabos et WC", "Nettoyage quotidien"],
  },
  {
    icon: "👕",
    title: "Laverie",
    desc: "Une laverie équipée de machines à laver et de sèche-linge est disponible sur le site. Pratique pour les longs séjours ou les familles avec de jeunes enfants.",
    detail: ["Machines à laver", "Sèche-linge", "Disponible toute la saison", "Paiement sur place"],
  },
  {
    icon: "🌊",
    title: "Accès rivière",
    desc: "La rivière coule en bordure du camping. Baignade, pêche ou simple contemplation : profitez de ce privilège unique qu'offre notre cadre naturel exceptionnel.",
    detail: ["Accès direct depuis le camping", "Baignade et pêche", "Cadre naturel préservé", "Surveillance parentale conseillée"],
  },
  {
    icon: "🅿️",
    title: "Parking",
    desc: "Un parking sécurisé est disponible sur le site. Une place de parking est incluse avec chaque hébergement ou emplacement loué.",
    detail: ["Parking sécurisé inclus", "Accès 24h/24", "Grands véhicules acceptés", "Camping-cars bienvenus"],
  },
  {
    icon: "📶",
    title: "Accueil & Information",
    desc: "Notre équipe est présente à la réception pour vous accueillir, vous conseiller sur les activités locales et vous aider à planifier votre séjour en Bourgogne.",
    detail: ["Réception ouverte en journée", "Conseils activités locales", "Cartes et guides disponibles", "Assistance en cas de besoin"],
  },
];

const infos = [
  { label: "Saison", value: "Avril – Octobre" },
  { label: "Check-in", value: "À partir de 14h" },
  { label: "Check-out", value: "Avant 12h" },
  { label: "Animaux", value: "Acceptés (laisse obligatoire)" },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 bg-gradient-to-br from-sage-dark to-forest overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 60%, #f8f4eb 0%, transparent 50%)`,
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <span className="inline-block text-sage-light text-xs font-semibold tracking-widest uppercase border border-sage-light/40 rounded-full px-4 py-1.5 mb-6">
            Services & équipements
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-warm-white mb-6">
            Tout pour un séjour parfait
          </h1>
          <p className="text-cream/75 text-lg leading-relaxed max-w-2xl mx-auto">
            Au Camping Moulin Jacquot, chaque détail est pensé pour votre confort.
            Profitez de nos équipements modernes sans jamais quitter la nature.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" className="w-full">
            <path d="M0 40 C480 10 960 0 1440 40 L1440 40 L0 40Z" fill="#f8f4eb" />
          </svg>
        </div>
      </section>

      {/* Grille services */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesMain.map((s) => (
              <div
                key={s.title}
                className="bg-warm-white rounded-2xl border border-beige-dark p-7 hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-xl font-bold text-forest mb-3">{s.title}</h3>
                <p className="text-foreground/65 text-sm leading-relaxed mb-5">{s.desc}</p>
                <ul className="space-y-1.5">
                  {s.detail.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-xs text-foreground/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-sage flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infos pratiques */}
      <section className="py-16 bg-beige">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sage text-xs font-semibold tracking-widest uppercase">
              Infos pratiques
            </span>
            <h2 className="text-3xl font-bold text-forest mt-3">
              Tout ce qu&apos;il faut savoir
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {infos.map((info) => (
              <div
                key={info.label}
                className="bg-warm-white rounded-xl p-5 text-center border border-beige-dark"
              >
                <p className="text-xs font-semibold text-sage uppercase tracking-wide mb-2">
                  {info.label}
                </p>
                <p className="text-forest font-bold text-sm">{info.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-forest-dark text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 70% 50%, #7a9e7e 0%, transparent 60%)`,
          }}
        />
        <div className="relative max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-warm-white mb-4">
            Des questions sur nos services ?
          </h2>
          <p className="text-cream/70 mb-8">
            Notre équipe est là pour répondre à toutes vos questions avant et
            pendant votre séjour.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 rounded-full bg-sage text-warm-white font-bold hover:bg-sage-dark transition-colors"
          >
            Nous contacter
          </Link>
        </div>
      </section>
    </>
  );
}
