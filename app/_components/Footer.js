import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-forest-dark text-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <p className="text-lg font-bold tracking-wide text-warm-white">
                Camping Moulin Jacquot
              </p>
              <p className="text-sage-light text-sm tracking-widest uppercase mt-0.5">
                La Belle Étoile
              </p>
            </div>
            <p className="text-cream/70 text-sm leading-relaxed">
              Un camping nature et chaleureux au cœur de la Bourgogne, sur les
              rives de la rivière, à Accolay.
            </p>
            <div className="flex items-center gap-1 mt-4">
              {[1, 2, 3, 4].map((i) => (
                <svg
                  key={i}
                  className="w-4 h-4 text-amber-400 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.381-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.786.57-1.841-.196-1.54-1.118l1.286-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69L9.05 2.927z" />
                </svg>
              ))}
              <svg
                className="w-4 h-4 text-amber-400 fill-current opacity-40"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.381-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.786.57-1.841-.196-1.54-1.118l1.286-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69L9.05 2.927z" />
              </svg>
              <span className="text-cream/60 text-xs ml-1">4.4/5</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-warm-white font-semibold text-sm tracking-widest uppercase mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/hebergements", label: "Hébergements" },
                { href: "/services", label: "Services" },
                { href: "/galerie", label: "Galerie photos" },
                { href: "/tarifs", label: "Tarifs" },
                { href: "/contact", label: "Contact & Réservation" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/70 text-sm hover:text-sage-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-warm-white font-semibold text-sm tracking-widest uppercase mb-5">
              Nous trouver
            </h3>
            <address className="not-italic space-y-3 text-sm text-cream/70">
              <p>
                Moulin Jacquot
                <br />
                89460 Accolay, Bourgogne
              </p>
              <p>
                Ouvert d&apos;avril à octobre
              </p>
              <a
                href="mailto:contact@camping-moulin-jacquot.fr"
                className="block hover:text-sage-light transition-colors"
              >
                contact@camping-moulin-jacquot.fr
              </a>
              <a
                href="tel:+33386000000"
                className="block hover:text-sage-light transition-colors"
              >
                +33 (0)3 86 00 00 00
              </a>
            </address>
            <Link
              href="/contact"
              className="inline-block mt-6 px-5 py-2.5 rounded-full text-sm font-semibold bg-sage text-warm-white hover:bg-sage-dark transition-colors"
            >
              Réserver un séjour
            </Link>
          </div>
        </div>

        <div className="border-t border-cream/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-cream/40">
          <p>
            © {new Date().getFullYear()} Camping Moulin Jacquot – La Belle
            Étoile. Tous droits réservés.
          </p>
          <p>Accolay · Bourgogne · France</p>
        </div>
      </div>
    </footer>
  );
}
