import Link from "next/link";

export const metadata = {
  title: "Tarifs – Camping Moulin Jacquot | Accolay, Bourgogne",
  description:
    "Consultez nos tarifs pour les mobil-homes, tipis et emplacements au Camping Moulin Jacquot. Ouvert d'avril à octobre en Bourgogne.",
};

const tarifsHebergements = [
  {
    title: "Mobil-home Confort",
    icon: "🏠",
    badge: "Populaire",
    badgeColor: "bg-sage text-warm-white",
    description: "Tout équipé pour la famille",
    tarifs: [
      { label: "Basse saison (avr. – juin, sept. – oct.)", prix: "65€" },
      { label: "Haute saison (juil. – août)", prix: "90€" },
      { label: "Week-end (2 nuits min.)", prix: "75€/nuit" },
      { label: "Semaine (7 nuits)", prix: "420€" },
    ],
    inclus: ["Eau, électricité incluses", "Literie fournie", "Terrasse privée"],
    highlight: true,
  },
  {
    title: "Tipi Authentique",
    icon: "⛺",
    badge: "Insolite",
    badgeColor: "bg-stone text-warm-white",
    description: "L'expérience unique",
    tarifs: [
      { label: "Basse saison (avr. – juin, sept. – oct.)", prix: "55€" },
      { label: "Haute saison (juil. – août)", prix: "75€" },
      { label: "Week-end (2 nuits min.)", prix: "65€/nuit" },
      { label: "Semaine (7 nuits)", prix: "350€" },
    ],
    inclus: ["Literie fournie", "Espace privatif", "Accès sanitaires"],
    highlight: false,
  },
  {
    title: "Emplacement Nature",
    icon: "🌿",
    badge: "Liberté",
    badgeColor: "bg-forest text-warm-white",
    description: "Tente, caravane, camping-car",
    tarifs: [
      { label: "1 véhicule + 2 personnes", prix: "18€/nuit" },
      { label: "Personne supplémentaire (+13 ans)", prix: "+ 4€/nuit" },
      { label: "Enfant (3 – 12 ans)", prix: "+ 2€/nuit" },
      { label: "Branchement électrique", prix: "+ 4€/nuit" },
    ],
    inclus: ["Emplacement herbu", "Accès sanitaires", "Eau courante proche"],
    highlight: false,
  },
];

const tarifsServices = [
  { service: "Douches chaudes", prix: "Incluses" },
  { service: "Laverie (machine à laver)", prix: "3€ / cycle" },
  { service: "Sèche-linge", prix: "2€ / cycle" },
  { service: "Vidange camping-car", prix: "5€" },
  { service: "Parking visiteur", prix: "3€ / jour" },
  { service: "Taxe de séjour (adulte)", prix: "0,50€ / nuit" },
  { service: "Animaux de compagnie", prix: "2€ / nuit" },
];

const conditionsInfo = [
  { label: "Acompte à la réservation", value: "30% du montant total" },
  { label: "Solde", value: "À l'arrivée" },
  { label: "Annulation gratuite", value: "Jusqu'à 7 jours avant" },
  { label: "Annulation tardive", value: "Acompte conservé" },
  { label: "Arrivée (check-in)", value: "14h – 19h" },
  { label: "Départ (check-out)", value: "Avant 12h" },
];

export default function TarifsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 bg-gradient-to-br from-forest to-sage-dark overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 80% 20%, #f8f4eb 0%, transparent 50%)`,
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <span className="inline-block text-sage-light text-xs font-semibold tracking-widest uppercase border border-sage-light/40 rounded-full px-4 py-1.5 mb-6">
            Nos tarifs
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-warm-white mb-6">
            Des prix clairs pour un séjour serein
          </h1>
          <p className="text-cream/75 text-lg leading-relaxed max-w-2xl mx-auto">
            Que vous choisissiez un mobil-home, un tipi ou un emplacement, nos tarifs
            sont transparents et adaptés à tous les budgets.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" className="w-full">
            <path d="M0 40 C480 10 960 0 1440 40 L1440 40 L0 40Z" fill="#f8f4eb" />
          </svg>
        </div>
      </section>

      {/* Tarifs hébergements */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-sage text-xs font-semibold tracking-widest uppercase">
              Hébergements
            </span>
            <h2 className="text-3xl font-bold text-forest mt-3">
              Tarifs par hébergement
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {tarifsHebergements.map((h) => (
              <div
                key={h.title}
                className={`rounded-2xl border overflow-hidden ${
                  h.highlight
                    ? "border-sage shadow-xl ring-2 ring-sage/30 scale-[1.02]"
                    : "border-beige-dark"
                } bg-warm-white`}
              >
                {h.highlight && (
                  <div className="bg-sage text-warm-white text-xs font-bold tracking-widest uppercase text-center py-2">
                    Choix populaire
                  </div>
                )}
                <div className="p-7">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-3xl">{h.icon}</span>
                      <h3 className="text-xl font-bold text-forest mt-2">{h.title}</h3>
                      <p className="text-foreground/55 text-sm">{h.description}</p>
                    </div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${h.badgeColor}`}>
                      {h.badge}
                    </span>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {h.tarifs.map((t) => (
                      <li
                        key={t.label}
                        className="flex items-start justify-between gap-3 py-2.5 border-b border-beige-dark last:border-0"
                      >
                        <span className="text-xs text-foreground/65 leading-relaxed">{t.label}</span>
                        <span className="text-forest font-bold text-sm whitespace-nowrap">{t.prix}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-1 mb-6">
                    {h.inclus.map((item) => (
                      <p key={item} className="flex items-center gap-2 text-xs text-sage">
                        <span>✓</span> {item}
                      </p>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className={`block text-center py-3 rounded-full text-sm font-bold transition-colors ${
                      h.highlight
                        ? "bg-sage text-warm-white hover:bg-sage-dark"
                        : "border-2 border-forest text-forest hover:bg-forest hover:text-warm-white"
                    }`}
                  >
                    Réserver
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tarifs services */}
      <section className="py-16 bg-beige">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-sage text-xs font-semibold tracking-widest uppercase">
              Prestations
            </span>
            <h2 className="text-3xl font-bold text-forest mt-3">
              Tarifs des services
            </h2>
          </div>

          <div className="bg-warm-white rounded-2xl border border-beige-dark overflow-hidden">
            {tarifsServices.map((item, i) => (
              <div
                key={item.service}
                className={`flex items-center justify-between px-6 py-4 ${
                  i !== tarifsServices.length - 1 ? "border-b border-beige-dark" : ""
                }`}
              >
                <span className="text-foreground/70 text-sm">{item.service}</span>
                <span className="text-forest font-bold text-sm">{item.prix}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conditions */}
      <section className="py-16 bg-cream">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-sage text-xs font-semibold tracking-widest uppercase">
              Réservation
            </span>
            <h2 className="text-3xl font-bold text-forest mt-3">
              Conditions & modalités
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {conditionsInfo.map((c) => (
              <div key={c.label} className="bg-warm-white rounded-xl p-5 border border-beige-dark">
                <p className="text-sage text-xs font-semibold uppercase tracking-wide mb-1">{c.label}</p>
                <p className="text-forest font-bold text-sm">{c.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 bg-sage/10 rounded-xl border border-sage/30 text-center">
            <p className="text-forest/80 text-sm">
              <span className="font-semibold">Tarifs indicatifs</span> — susceptibles de varier selon les disponibilités et périodes.
              Contactez-nous pour un devis personnalisé ou une réservation de groupe.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-forest-dark text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, #7a9e7e 0%, transparent 60%)`,
          }}
        />
        <div className="relative max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-warm-white mb-4">
            Prêt à réserver votre séjour ?
          </h2>
          <p className="text-cream/70 mb-8">
            Contactez-nous pour vérifier les disponibilités et confirmer votre réservation.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 rounded-full bg-sage text-warm-white font-bold hover:bg-sage-dark transition-colors shadow-lg"
          >
            Réserver maintenant
          </Link>
        </div>
      </section>
    </>
  );
}
