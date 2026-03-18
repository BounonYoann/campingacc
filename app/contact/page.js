"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    nom: "",
    email: "",
    telephone: "",
    hebergement: "",
    arrivee: "",
    depart: "",
    personnes: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Simulation d'envoi — à connecter à un vrai backend
    setSent(true);
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 bg-gradient-to-br from-forest-dark to-sage-dark overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 40% 60%, #a8c5a0 0%, transparent 50%)`,
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <span className="inline-block text-sage-light text-xs font-semibold tracking-widest uppercase border border-sage-light/40 rounded-full px-4 py-1.5 mb-6">
            Contact & Réservation
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-warm-white mb-6">
            Planifiez votre séjour
          </h1>
          <p className="text-cream/75 text-lg leading-relaxed max-w-2xl mx-auto">
            Remplissez le formulaire et nous vous répondrons dans les 24h pour
            confirmer les disponibilités et finaliser votre réservation.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" className="w-full">
            <path d="M0 40 C480 10 960 0 1440 40 L1440 40 L0 40Z" fill="#f8f4eb" />
          </svg>
        </div>
      </section>

      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">

            {/* Infos contact */}
            <div className="lg:col-span-1 space-y-6">
              <div>
                <span className="text-sage text-xs font-semibold tracking-widest uppercase">
                  Nous trouver
                </span>
                <h2 className="text-2xl font-bold text-forest mt-2 mb-6">
                  Informations pratiques
                </h2>
              </div>

              {[
                {
                  icon: "📍",
                  title: "Adresse",
                  lines: ["Moulin Jacquot", "89460 Accolay", "Bourgogne, France"],
                },
                {
                  icon: "📞",
                  title: "Téléphone",
                  lines: ["+33 (0)3 86 00 00 00"],
                  href: "tel:+33386000000",
                },
                {
                  icon: "✉️",
                  title: "Email",
                  lines: ["contact@camping-moulin-jacquot.fr"],
                  href: "mailto:contact@camping-moulin-jacquot.fr",
                },
                {
                  icon: "🕐",
                  title: "Réception ouverte",
                  lines: ["8h – 12h et 14h – 19h", "Avril à Octobre"],
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 p-4 bg-warm-white rounded-xl border border-beige-dark">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-sage uppercase tracking-wide mb-1">
                      {item.title}
                    </p>
                    {item.lines.map((line) =>
                      item.href ? (
                        <a
                          key={line}
                          href={item.href}
                          className="block text-sm text-forest hover:text-sage transition-colors font-medium"
                        >
                          {line}
                        </a>
                      ) : (
                        <p key={line} className="text-sm text-foreground/70">
                          {line}
                        </p>
                      )
                    )}
                  </div>
                </div>
              ))}

              {/* Accès */}
              <div className="p-5 bg-forest/5 rounded-xl border border-beige-dark">
                <p className="text-xs font-semibold text-sage uppercase tracking-wide mb-3">
                  Comment venir
                </p>
                <ul className="space-y-2 text-sm text-foreground/65">
                  <li>🚗 Depuis Paris : A6 → Auxerre → Accolay (2h30)</li>
                  <li>🚆 Train jusqu&apos;à Auxerre puis bus ou taxi</li>
                  <li>🚴 La Véloscénie et l&apos;EuroVelo 6 passent à proximité</li>
                </ul>
              </div>
            </div>

            {/* Formulaire */}
            <div className="lg:col-span-2">
              {sent ? (
                <div className="bg-warm-white rounded-2xl border border-sage/40 p-12 text-center shadow-sm">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="text-2xl font-bold text-forest mb-3">
                    Message envoyé !
                  </h3>
                  <p className="text-foreground/65 leading-relaxed max-w-md mx-auto">
                    Merci pour votre demande. Nous vous contacterons dans les 24h
                    pour confirmer les disponibilités et finaliser votre réservation.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 px-6 py-3 rounded-full border-2 border-forest text-forest font-semibold text-sm hover:bg-forest hover:text-warm-white transition-colors"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-warm-white rounded-2xl border border-beige-dark p-8 shadow-sm space-y-6"
                >
                  <h2 className="text-2xl font-bold text-forest mb-2">
                    Demande de réservation
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-forest uppercase tracking-wide mb-2">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        name="nom"
                        required
                        value={form.nom}
                        onChange={handleChange}
                        placeholder="Jean Dupont"
                        className="w-full px-4 py-3 rounded-xl border border-beige-dark bg-cream text-foreground placeholder-foreground/30 focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-forest uppercase tracking-wide mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jean@exemple.fr"
                        className="w-full px-4 py-3 rounded-xl border border-beige-dark bg-cream text-foreground placeholder-foreground/30 focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-forest uppercase tracking-wide mb-2">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        name="telephone"
                        value={form.telephone}
                        onChange={handleChange}
                        placeholder="+33 6 00 00 00 00"
                        className="w-full px-4 py-3 rounded-xl border border-beige-dark bg-cream text-foreground placeholder-foreground/30 focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-forest uppercase tracking-wide mb-2">
                        Hébergement souhaité
                      </label>
                      <select
                        name="hebergement"
                        value={form.hebergement}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-beige-dark bg-cream text-foreground focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage transition-colors text-sm"
                      >
                        <option value="">Choisir...</option>
                        <option value="mobil-home">Mobil-home</option>
                        <option value="tipi">Tipi</option>
                        <option value="emplacement">Emplacement</option>
                        <option value="autre">Autre / Non défini</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-forest uppercase tracking-wide mb-2">
                        Date d&apos;arrivée
                      </label>
                      <input
                        type="date"
                        name="arrivee"
                        value={form.arrivee}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-beige-dark bg-cream text-foreground focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-forest uppercase tracking-wide mb-2">
                        Date de départ
                      </label>
                      <input
                        type="date"
                        name="depart"
                        value={form.depart}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-beige-dark bg-cream text-foreground focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-forest uppercase tracking-wide mb-2">
                        Nb de personnes
                      </label>
                      <select
                        name="personnes"
                        value={form.personnes}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-beige-dark bg-cream text-foreground focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage transition-colors text-sm"
                      >
                        <option value="">...</option>
                        {[1, 2, 3, 4, 5, 6, "7+"].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? "personne" : "personnes"}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-forest uppercase tracking-wide mb-2">
                      Message / Questions
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Précisez vos besoins, questions particulières, animaux de compagnie..."
                      className="w-full px-4 py-3 rounded-xl border border-beige-dark bg-cream text-foreground placeholder-foreground/30 focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage transition-colors text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-sage text-warm-white font-bold text-base hover:bg-sage-dark transition-colors shadow-md"
                  >
                    Envoyer ma demande
                  </button>

                  <p className="text-xs text-foreground/40 text-center">
                    Réponse garantie sous 24h. Vos données ne sont pas partagées avec des tiers.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Carte Google Maps */}
      <section className="bg-beige pb-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-sage text-xs font-semibold tracking-widest uppercase">
              Localisation
            </span>
            <h2 className="text-2xl font-bold text-forest mt-2">
              Accolay, Bourgogne
            </h2>
          </div>
          <div className="rounded-2xl overflow-hidden border border-beige-dark shadow-sm">
            <iframe
              title="Camping Moulin Jacquot – Accolay"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2694.5!2d3.6261!3d47.7061!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47ef4b5a2e8b1234%3A0x1234567890abcdef!2sAccolay%2C%2089460%2C%20France!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
