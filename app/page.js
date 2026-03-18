import Link from "next/link";

/* ─── Petites icônes SVG inline ─── */
function IconTree() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3L5 12h4v9h6v-9h4L12 3z" />
    </svg>
  );
}
function IconWave() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12c1.5-2 3-2 4.5 0s3 2 4.5 0 3-2 4.5 0 3 2 4.5 0" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 17c1.5-2 3-2 4.5 0s3 2 4.5 0 3-2 4.5 0 3 2 4.5 0" />
    </svg>
  );
}
function IconBike() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="5.5" cy="17.5" r="3.5" />
      <circle cx="18.5" cy="17.5" r="3.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 17.5l5-9 4 4 3-4" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 8.5h5" />
    </svg>
  );
}
function IconStar() {
  return (
    <svg viewBox="0 0 20 20" className="w-5 h-5 fill-current">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.381-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.786.57-1.841-.196-1.54-1.118l1.286-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69L9.05 2.927z" />
    </svg>
  );
}

/* ─── Données ─── */
const hebergements = [
  {
    title: "Mobil-home",
    desc: "Hébergements confortables tout équipés, idéaux pour un séjour en famille. Terrasse privée, cuisine équipée, clim.",
    capacity: "2 à 6 personnes",
    badge: "Populaire",
    gradient: "from-forest/80 to-sage-dark/90",
    icon: "🏠",
  },
  {
    title: "Tipi",
    desc: "Une expérience unique au cœur de la nature. Dormez sous les étoiles dans nos tipis authentiques et chaleureux.",
    capacity: "2 à 4 personnes",
    badge: "Insolite",
    gradient: "from-stone/80 to-forest/80",
    icon: "⛺",
  },
  {
    title: "Emplacement",
    desc: "Libres et spacieux, nos emplacements herbus accueillent tentes, caravanes et camping-cars dans un cadre naturel.",
    capacity: "Tente / Caravane",
    badge: "Nature",
    gradient: "from-sage-dark/80 to-forest-dark/90",
    icon: "🌿",
  },
];

const services = [
  { icon: "🥐", title: "Snack & dépôt de pain", desc: "Petit-déjeuner et repas légers sur place, pain frais chaque matin." },
  { icon: "🚿", title: "Sanitaires modernes", desc: "Blocs sanitaires propres et bien entretenus, douches chaudes incluses." },
  { icon: "👕", title: "Laverie", desc: "Machines à laver et sèche-linge disponibles pour tous les campeurs." },
  { icon: "🌊", title: "Accès rivière", desc: "Baignade et pêche en bord de rivière directement depuis le camping." },
];

const activites = [
  { icon: <IconWave />, title: "Rivière & Baignade", desc: "Profitez du cours d'eau qui longe le camping pour vous baigner ou pêcher dans un cadre idyllique." },
  { icon: <IconBike />, title: "Vélo & Randonnée", desc: "Des pistes cyclables et sentiers de randonnée partent directement du camping, à travers la Bourgogne." },
  { icon: <IconTree />, title: "Nature & Forêt", desc: "Forêts, prairies et paysages bucoliques de Bourgogne à explorer en famille ou entre amis." },
];

const stats = [
  { value: "38", label: "Emplacements", suffix: "" },
  { value: "4.4", label: "Avis visiteurs", suffix: "/5" },
  { value: "3", label: "Types d'hébergement", suffix: "" },
  { value: "100%", label: "Nature & calme", suffix: "" },
];

const galleryItems = [
  { bg: "bg-forest/20", label: "Bord de rivière" },
  { bg: "bg-sage/20", label: "Mobil-home" },
  { bg: "bg-stone/20", label: "Tipi" },
  { bg: "bg-beige-dark/60", label: "Emplacements" },
  { bg: "bg-forest/15", label: "Forêt" },
  { bg: "bg-sage/15", label: "Vue panoramique" },
];

/* ─── Page ─── */
export default function HomePage() {
  return (
    <>
      {/* ══════════ HERO ══════════ */}
      <section className="relative min-h-screen bg-forest-dark overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-forest-dark via-forest to-sage-dark opacity-90" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, #7a9e7e 0%, transparent 50%), radial-gradient(circle at 80% 20%, #a8c5a0 0%, transparent 40%)`,
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-36 pb-24 lg:pt-44">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Colonne gauche */}
            <div className="animate-fade-in-up">
              <span className="inline-block text-sage-light text-xs font-semibold tracking-widest uppercase border border-sage-light/40 rounded-full px-4 py-1.5 mb-6">
                Accolay · Bourgogne · France
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-warm-white leading-tight tracking-tight mb-6">
                Camping{" "}
                <span className="text-sage-light">Moulin Jacquot</span>
                <br />
                <em className="font-light not-italic text-3xl sm:text-4xl lg:text-5xl">
                  La Belle Étoile
                </em>
              </h1>
              <p className="text-cream/80 text-lg leading-relaxed mb-10 max-w-md">
                Un havre de paix en Bourgogne. Glissez-vous dans la nature, au
                bord de la rivière, et laissez le calme et la beauté du
                paysage vous ressourcer.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-sage text-warm-white font-semibold text-base hover:bg-sage-dark transition-colors shadow-lg"
                >
                  Réserver un séjour
                </Link>
                <Link
                  href="/hebergements"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-warm-white/30 text-warm-white font-semibold text-base hover:bg-warm-white/10 transition-colors"
                >
                  Découvrir les hébergements
                </Link>
              </div>

              <div className="flex items-center gap-3 mt-10 pt-8 border-t border-cream/10">
                <div className="flex text-amber-400">
                  {[1, 2, 3, 4].map((i) => (
                    <IconStar key={i} />
                  ))}
                  <span className="opacity-40"><IconStar /></span>
                </div>
                <p className="text-cream/70 text-sm">
                  <span className="text-warm-white font-semibold">4.4/5</span>{" "}
                  · Avis vérifiés de nos campeurs
                </p>
              </div>
            </div>

            {/* Colonne droite */}
            <div className="animate-fade-in-up-delay hidden lg:block">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-sage/30 to-forest/40 border border-white/10 aspect-[4/3] flex items-center justify-center shadow-2xl">
                  <div className="text-center p-8">
                    <div className="text-7xl mb-4">🌿</div>
                    <p className="text-warm-white/80 text-lg font-medium">
                      Nature · Rivière · Étoiles
                    </p>
                    <p className="text-cream/50 text-sm mt-1">Accolay, Bourgogne</p>
                  </div>
                </div>
                <div className="absolute -bottom-4 -left-4 bg-warm-white rounded-xl p-4 shadow-xl">
                  <p className="text-forest font-bold text-2xl">38</p>
                  <p className="text-stone text-xs font-medium">emplacements</p>
                </div>
                <div className="absolute -top-4 -right-4 bg-sage rounded-xl p-4 shadow-xl text-warm-white">
                  <p className="font-bold text-2xl">4.4★</p>
                  <p className="text-xs font-medium opacity-90">avis clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full">
            <path d="M0 60 C360 20 720 0 1080 20 L1440 60 L0 60Z" fill="#f8f4eb" />
          </svg>
        </div>
      </section>

      {/* ══════════ PRÉSENTATION ══════════ */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-sage text-xs font-semibold tracking-widest uppercase">
                Notre histoire
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-forest mt-3 mb-6 leading-tight">
                Un camping familial au cœur de la Bourgogne
              </h2>
              <p className="text-foreground/70 leading-relaxed mb-5">
                Niché à Accolay, en pleine nature bourguignonne, le Camping Moulin
                Jacquot – La Belle Étoile vous invite à une parenthèse hors du temps.
                Ici, la rivière chante, les arbres murmurent et le ciel étoilé s'offre
                à vous chaque soir.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-8">
                Que vous soyez en famille, en couple ou entre amis, nos 38 emplacements
                et hébergements insolites vous accueillent dans un cadre naturel préservé.
                Mobil-homes confortables, tipis authentiques ou emplacements nus : choisissez
                votre façon de vivre la nature.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Nature préservée", "Bord de rivière", "Hébergements insolites", "Ambiance familiale"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 rounded-full text-sm font-medium bg-beige text-forest border border-beige-dark"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-gradient-to-br from-forest/15 to-sage/20 aspect-square flex items-center justify-center border border-beige-dark">
                <span className="text-6xl">🏕️</span>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-beige to-beige-dark aspect-square flex items-center justify-center border border-beige-dark mt-8">
                <span className="text-6xl">🌊</span>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-sage/10 to-beige aspect-square flex items-center justify-center border border-beige-dark -mt-4">
                <span className="text-6xl">🌙</span>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-forest/10 to-sage/15 aspect-square flex items-center justify-center border border-beige-dark">
                <span className="text-6xl">🚴</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ CHIFFRES CLÉS ══════════ */}
      <section className="py-20 bg-forest">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`text-center ${i < 3 ? "border-r border-cream/10" : ""}`}
              >
                <p className="text-4xl sm:text-5xl font-bold text-warm-white">
                  {stat.value}
                  <span className="text-sage-light text-2xl">{stat.suffix}</span>
                </p>
                <p className="text-cream/60 text-sm font-medium mt-2 tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ HÉBERGEMENTS ══════════ */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-sage text-xs font-semibold tracking-widest uppercase">
              Nos hébergements
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-forest mt-3 mb-4">
              Choisissez votre façon de séjourner
            </h2>
            <p className="text-foreground/60 max-w-xl mx-auto">
              Du confort du mobil-home à l&apos;authenticité du tipi, chaque hébergement
              est pensé pour vous offrir une immersion totale dans la nature.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {hebergements.map((h) => (
              <div
                key={h.title}
                className="group relative rounded-2xl overflow-hidden bg-cream border border-beige-dark hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className={`h-48 bg-gradient-to-br ${h.gradient} flex items-center justify-center relative`}
                >
                  <span className="text-6xl">{h.icon}</span>
                  <span className="absolute top-4 right-4 bg-warm-white/90 text-forest text-xs font-bold px-3 py-1 rounded-full">
                    {h.badge}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-forest mb-2">{h.title}</h3>
                  <p className="text-foreground/65 text-sm leading-relaxed mb-4">{h.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-sage bg-sage/10 px-3 py-1 rounded-full">
                      {h.capacity}
                    </span>
                    <Link
                      href="/hebergements"
                      className="text-forest text-sm font-semibold hover:text-sage transition-colors"
                    >
                      En savoir plus →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/hebergements"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-forest text-forest font-semibold hover:bg-forest hover:text-warm-white transition-colors"
            >
              Voir tous les hébergements
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ SERVICES ══════════ */}
      <section className="py-24 bg-beige">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-sage text-xs font-semibold tracking-widest uppercase">
                Services & équipements
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-forest mt-3 mb-6">
                Tout le confort en pleine nature
              </h2>
              <p className="text-foreground/65 leading-relaxed mb-8">
                Pour que votre séjour soit parfait, nous mettons à disposition
                des équipements modernes et des services pensés pour votre confort.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((s) => (
                  <div
                    key={s.title}
                    className="flex gap-4 p-4 bg-warm-white rounded-xl border border-beige-dark"
                  >
                    <span className="text-2xl flex-shrink-0">{s.icon}</span>
                    <div>
                      <h4 className="font-semibold text-forest text-sm">{s.title}</h4>
                      <p className="text-foreground/60 text-xs leading-relaxed mt-0.5">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 mt-8 px-7 py-3.5 rounded-full bg-forest text-warm-white font-semibold text-sm hover:bg-forest-dark transition-colors"
              >
                Tous nos services
              </Link>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-forest/10 via-sage/10 to-beige-dark/50 p-10 flex items-center justify-center border border-beige-dark min-h-64">
              <div className="text-center">
                <div className="text-7xl mb-4">🌿</div>
                <p className="text-forest font-semibold text-lg">Ouvert d&apos;avril à octobre</p>
                <p className="text-foreground/50 text-sm mt-1">Bourgogne · Accolay</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ ACTIVITÉS ══════════ */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-sage text-xs font-semibold tracking-widest uppercase">
              Activités & environnement
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-forest mt-3 mb-4">
              La Bourgogne à portée de main
            </h2>
            <p className="text-foreground/60 max-w-xl mx-auto">
              Rivière, forêts, vignobles et villages pittoresques : la région vous
              offre mille façons de vous évader.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {activites.map((a) => (
              <div
                key={a.title}
                className="text-center p-8 rounded-2xl bg-warm-white border border-beige-dark hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-forest/10 text-forest mb-5">
                  {a.icon}
                </div>
                <h3 className="text-lg font-bold text-forest mb-3">{a.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ GALERIE ══════════ */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-sage text-xs font-semibold tracking-widest uppercase">
              Galerie photos
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-forest mt-3 mb-4">
              Une image vaut mille mots
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className={`relative rounded-2xl overflow-hidden ${item.bg} border border-beige-dark flex items-end ${
                  i === 0 ? "row-span-2" : ""
                }`}
                style={{ height: i === 0 ? "480px" : "220px" }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl opacity-25">🌿</span>
                </div>
                <div className="relative w-full p-4 bg-gradient-to-t from-forest/50 to-transparent">
                  <p className="text-warm-white text-sm font-medium">{item.label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/galerie"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-forest text-forest font-semibold hover:bg-forest hover:text-warm-white transition-colors"
            >
              Voir toute la galerie
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ AVIS ══════════ */}
      <section className="py-20 bg-beige">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sage text-xs font-semibold tracking-widest uppercase">
              Témoignages
            </span>
            <h2 className="text-3xl font-bold text-forest mt-3">
              Ce que disent nos campeurs
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Marie L.",
                note: "★★★★★",
                text: "Un endroit magique au bord de l'eau. Les tipis sont incroyables et l'atmosphère est vraiment unique. On reviendra !",
              },
              {
                name: "Thomas B.",
                note: "★★★★★",
                text: "Camping très bien entretenu, personnel accueillant. Mes enfants ont adoré se baigner dans la rivière. Parfait pour les familles.",
              },
              {
                name: "Sophie M.",
                note: "★★★★☆",
                text: "Cadre naturel magnifique, emplacements spacieux. Le snack est pratique et le pain est délicieux. On se sent vraiment au calme.",
              },
            ].map((avis) => (
              <div
                key={avis.name}
                className="bg-warm-white rounded-2xl p-6 border border-beige-dark"
              >
                <p className="text-amber-400 text-sm mb-3">{avis.note}</p>
                <p className="text-foreground/70 text-sm leading-relaxed mb-4 italic">
                  &ldquo;{avis.text}&rdquo;
                </p>
                <p className="text-forest font-semibold text-sm">{avis.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA CONTACT / RÉSERVATION ══════════ */}
      <section className="py-24 bg-forest-dark relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 70%, #7a9e7e 0%, transparent 60%)`,
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <span className="text-sage-light text-xs font-semibold tracking-widest uppercase">
            Réservation
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-warm-white mt-4 mb-5">
            Prêt à vivre l&apos;expérience ?
          </h2>
          <p className="text-cream/70 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Réservez votre séjour dès maintenant et venez vous ressourcer au Camping
            Moulin Jacquot – La Belle Étoile. Disponibilités en temps réel sur demande.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-10 py-4 rounded-full bg-sage text-warm-white font-bold text-base hover:bg-sage-dark transition-colors shadow-lg"
            >
              Réserver maintenant
            </Link>
            <Link
              href="/tarifs"
              className="px-10 py-4 rounded-full border border-warm-white/30 text-warm-white font-semibold text-base hover:bg-warm-white/10 transition-colors"
            >
              Voir les tarifs
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-6 mt-16 pt-12 border-t border-cream/10">
            {[
              { icon: "📍", label: "Accolay, Bourgogne" },
              { icon: "📅", label: "Avril – Octobre" },
              { icon: "📞", label: "+33 (0)3 86 00 00 00" },
            ].map((info) => (
              <div key={info.label} className="text-center">
                <div className="text-2xl mb-2">{info.icon}</div>
                <p className="text-cream/60 text-sm">{info.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
