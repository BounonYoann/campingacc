import Link from "next/link";

export const metadata = {
  title: "Galerie – Camping Moulin Jacquot | Accolay, Bourgogne",
  description:
    "Découvrez en images le Camping Moulin Jacquot – La Belle Étoile : mobil-homes, tipis, emplacements, rivière et cadre naturel en Bourgogne.",
};

const categories = [
  { id: "tous", label: "Tous" },
  { id: "hebergements", label: "Hébergements" },
  { id: "nature", label: "Nature & Rivière" },
  { id: "activites", label: "Activités" },
  { id: "ambiance", label: "Ambiance" },
];

const photos = [
  { id: 1, cat: "nature", label: "La rivière au lever du soleil", bg: "from-forest/30 to-sage/20", emoji: "🌅", tall: true },
  { id: 2, cat: "hebergements", label: "Mobil-home terrasse", bg: "from-beige to-beige-dark/70", emoji: "🏠" },
  { id: 3, cat: "hebergements", label: "Intérieur tipi", bg: "from-stone/40 to-forest/20", emoji: "⛺" },
  { id: 4, cat: "nature", label: "Bord de rivière", bg: "from-sage/20 to-forest/25", emoji: "🌊", wide: true },
  { id: 5, cat: "activites", label: "Vélo en Bourgogne", bg: "from-forest/15 to-sage-dark/20", emoji: "🚴" },
  { id: 6, cat: "ambiance", label: "Coucher de soleil", bg: "from-stone/30 to-beige-dark/60", emoji: "🌇", tall: true },
  { id: 7, cat: "hebergements", label: "Emplacement ombragé", bg: "from-forest/20 to-sage/15", emoji: "🌿" },
  { id: 8, cat: "ambiance", label: "Feu de camp", bg: "from-stone/50 to-forest-dark/40", emoji: "🔥" },
  { id: 9, cat: "nature", label: "Forêt de Bourgogne", bg: "from-forest/25 to-sage-dark/20", emoji: "🌳" },
  { id: 10, cat: "activites", label: "Pêche en rivière", bg: "from-sage/15 to-forest/20", emoji: "🎣" },
  { id: 11, cat: "ambiance", label: "Nuit étoilée", bg: "from-forest-dark/60 to-sage-dark/40", emoji: "✨", wide: true },
  { id: 12, cat: "hebergements", label: "Vue sur les emplacements", bg: "from-beige/80 to-sage/15", emoji: "🏕️" },
];

export default function GaleriePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 bg-gradient-to-br from-forest-dark via-forest to-sage-dark overflow-hidden">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `radial-gradient(circle at 60% 40%, #a8c5a0 0%, transparent 50%)`,
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <span className="inline-block text-sage-light text-xs font-semibold tracking-widest uppercase border border-sage-light/40 rounded-full px-4 py-1.5 mb-6">
            Galerie photos
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-warm-white mb-6">
            Découvrez le camping en images
          </h1>
          <p className="text-cream/75 text-lg leading-relaxed max-w-2xl mx-auto">
            Plongez dans l&apos;atmosphère unique du Camping Moulin Jacquot : nature
            préservée, hébergements chaleureux et paysages de Bourgogne.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" className="w-full">
            <path d="M0 40 C480 10 960 0 1440 40 L1440 40 L0 40Z" fill="#f8f4eb" />
          </svg>
        </div>
      </section>

      {/* Galerie */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          {/* Note placeholder */}
          <div className="mb-8 p-4 bg-beige rounded-xl border border-beige-dark text-center">
            <p className="text-stone text-sm">
              📷 <span className="font-medium">Ajoutez vos photos ici</span> — remplacez les visuels de démonstration par les vraies photos du camping.
            </p>
          </div>

          {/* Grille masonry simulée */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${photo.bg} border border-beige-dark group cursor-pointer ${
                  photo.tall ? "row-span-2" : ""
                } ${photo.wide ? "col-span-2" : ""}`}
                style={{
                  height: photo.tall ? "460px" : photo.wide ? "200px" : "220px",
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl opacity-30 group-hover:opacity-50 transition-opacity">
                    {photo.emoji}
                  </span>
                </div>
                <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/20 transition-all duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-forest/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-warm-white text-sm font-medium">{photo.label}</p>
                </div>
                {/* Label visible par défaut */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-forest/40 to-transparent group-hover:opacity-0 transition-opacity">
                  <p className="text-warm-white/80 text-xs font-medium">{photo.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-forest text-warm-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-4">
            Envie de vivre ça en vrai ?
          </h2>
          <p className="text-cream/70 mb-8">
            Réservez votre séjour et créez vos propres souvenirs dans ce cadre exceptionnel.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-full bg-warm-white text-forest font-bold hover:bg-cream transition-colors"
            >
              Réserver maintenant
            </Link>
            <Link
              href="/hebergements"
              className="px-8 py-4 rounded-full border border-warm-white/30 text-warm-white font-semibold hover:bg-warm-white/10 transition-colors"
            >
              Voir les hébergements
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
