export default function DDSTechSecurity() {
  return (
    <div className="bg-black text-white min-h-screen font-sans">
      {/* HEADER */}
      <header className="flex items-center justify-between px-6 py-5 border-b border-yellow-500">
        <div>
          <h1 className="text-3xl font-extrabold text-yellow-400">DDS TECH & SECURITY</h1>
          <p className="text-sm text-gray-300">Solutions Technologiques & Sécurité</p>
        </div>

        <nav className="hidden md:flex gap-6 text-sm font-semibold">
          <a href="#accueil" className="hover:text-yellow-400">Accueil</a>
          <a href="#services" className="hover:text-yellow-400">Services</a>
          <a href="#portfolio" className="hover:text-yellow-400">Portfolio</a>
          <a href="#contact" className="hover:text-yellow-400">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section
        id="accueil"
        className="grid md:grid-cols-2 gap-10 px-6 md:px-16 py-20 items-center"
      >
        <div>
          <span className="bg-yellow-500 text-black px-4 py-2 rounded-full text-sm font-bold">
            Disponible 7j/7 à Dakar
          </span>

          <h2 className="text-5xl md:text-6xl font-extrabold mt-6 leading-tight">
            Réparation, Développement & Sécurité
          </h2>

          <p className="text-gray-300 mt-6 text-lg leading-8">
            DDS Tech & Security vous accompagne dans la réparation de téléphones,
            le développement web & mobile, l’installation de caméras de surveillance
            et la maintenance informatique à Dakar.
          </p>

          <div className="flex gap-4 mt-8 flex-wrap">
            <a
              href="https://wa.me/221787536191"
              className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-6 py-4 rounded-xl"
            >
              WhatsApp
            </a>

            <a
              href="#services"
              className="border border-yellow-500 hover:bg-yellow-500 hover:text-black px-6 py-4 rounded-xl font-bold"
            >
              Voir les services
            </a>
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-500 to-yellow-300 p-1 rounded-3xl shadow-2xl">
          <div className="bg-black rounded-3xl p-10 h-full">
            <div className="grid grid-cols-2 gap-5">
              <div className="bg-zinc-900 rounded-2xl p-6 border border-yellow-500">
                <h3 className="text-yellow-400 text-xl font-bold">Téléphones</h3>
                <p className="text-gray-400 mt-2">Réparation toutes marques</p>
              </div>

              <div className="bg-zinc-900 rounded-2xl p-6 border border-yellow-500">
                <h3 className="text-yellow-400 text-xl font-bold">Caméras</h3>
                <p className="text-gray-400 mt-2">Installation & Surveillance</p>
              </div>

              <div className="bg-zinc-900 rounded-2xl p-6 border border-yellow-500">
                <h3 className="text-yellow-400 text-xl font-bold">Sites Web</h3>
                <p className="text-gray-400 mt-2">Design moderne & rapide</p>
              </div>

              <div className="bg-zinc-900 rounded-2xl p-6 border border-yellow-500">
                <h3 className="text-yellow-400 text-xl font-bold">Maintenance</h3>
                <p className="text-gray-400 mt-2">Support informatique</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-6 md:px-16 py-20 bg-zinc-950">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold text-yellow-400">Nos Services</h2>
          <p className="text-gray-400 mt-4 text-lg">
            Des solutions modernes pour particuliers et entreprises.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-black border border-yellow-500 rounded-3xl p-8 hover:scale-105 transition">
            <div className="text-5xl mb-5">📱</div>
            <h3 className="text-2xl font-bold text-yellow-400">Réparation Téléphones</h3>
            <p className="text-gray-400 mt-4 leading-7">
              Écran cassé, batterie, connecteur de charge, déblocage et maintenance.
            </p>
          </div>

          <div className="bg-black border border-yellow-500 rounded-3xl p-8 hover:scale-105 transition">
            <div className="text-5xl mb-5">💻</div>
            <h3 className="text-2xl font-bold text-yellow-400">Développement Web</h3>
            <p className="text-gray-400 mt-4 leading-7">
              Création de sites web modernes, rapides et optimisés.
            </p>
          </div>

          <div className="bg-black border border-yellow-500 rounded-3xl p-8 hover:scale-105 transition">
            <div className="text-5xl mb-5">📷</div>
            <h3 className="text-2xl font-bold text-yellow-400">Caméras Surveillance</h3>
            <p className="text-gray-400 mt-4 leading-7">
              Installation HD, accès à distance et sécurité intelligente.
            </p>
          </div>

          <div className="bg-black border border-yellow-500 rounded-3xl p-8 hover:scale-105 transition">
            <div className="text-5xl mb-5">🛠️</div>
            <h3 className="text-2xl font-bold text-yellow-400">Maintenance IT</h3>
            <p className="text-gray-400 mt-4 leading-7">
              Réseau, Wi-Fi, imprimantes et assistance informatique.
            </p>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="px-6 md:px-16 py-20">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold text-yellow-400">Portfolio</h2>
          <p className="text-gray-400 mt-4 text-lg">
            Quelques exemples de projets et interventions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-yellow-500">
            <div className="h-56 bg-gradient-to-br from-yellow-400 to-yellow-600"></div>
            <div className="p-6">
              <h3 className="text-2xl font-bold">Installation Caméras</h3>
              <p className="text-gray-400 mt-3">
                Installation complète pour boutique à Dakar.
              </p>
            </div>
          </div>

          <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-yellow-500">
            <div className="h-56 bg-gradient-to-br from-yellow-500 to-black"></div>
            <div className="p-6">
              <h3 className="text-2xl font-bold">Site Web Professionnel</h3>
              <p className="text-gray-400 mt-3">
                Création d’un site moderne responsive.
              </p>
            </div>
          </div>

          <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-yellow-500">
            <div className="h-56 bg-gradient-to-br from-zinc-700 to-yellow-500"></div>
            <div className="p-6">
              <h3 className="text-2xl font-bold">Réparation Smartphone</h3>
              <p className="text-gray-400 mt-3">
                Changement d’écran et diagnostic rapide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-6 md:px-16 py-20 bg-zinc-950">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold text-yellow-400">
            Pourquoi Nous Choisir ?
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          <div className="bg-black rounded-2xl p-8 border border-yellow-500 text-center">
            <div className="text-5xl">⚡</div>
            <h3 className="text-xl font-bold mt-4">Rapide</h3>
          </div>

          <div className="bg-black rounded-2xl p-8 border border-yellow-500 text-center">
            <div className="text-5xl">✅</div>
            <h3 className="text-xl font-bold mt-4">Professionnel</h3>
          </div>

          <div className="bg-black rounded-2xl p-8 border border-yellow-500 text-center">
            <div className="text-5xl">🔒</div>
            <h3 className="text-xl font-bold mt-4">Sécurisé</h3>
          </div>

          <div className="bg-black rounded-2xl p-8 border border-yellow-500 text-center">
            <div className="text-5xl">📞</div>
            <h3 className="text-xl font-bold mt-4">Support 7j/7</h3>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 md:px-16 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-extrabold text-yellow-400">
              Contactez-nous
            </h2>

            <p className="text-gray-400 mt-6 text-lg leading-8">
              Besoin d’un dépannage, d’un site web ou d’une installation caméra ?
              Contactez DDS Tech & Security dès maintenant.
            </p>

            <div className="mt-8 space-y-5 text-lg">
              <p>📞 787536191</p>
              <p>📧 cherifibrahim808@gmail.com</p>
              <p>📍 Dakar, Sénégal</p>
            </div>
          </div>

          <div className="bg-zinc-950 border border-yellow-500 rounded-3xl p-8">
            <form className="space-y-5">
              <input
                type="text"
                placeholder="Votre nom"
                className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-yellow-500"
              />

              <input
                type="email"
                placeholder="Votre email"
                className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-yellow-500"
              />

              <textarea
                rows="5"
                placeholder="Votre message"
                className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-yellow-500"
              ></textarea>

              <button
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl w-full"
              >
                Envoyer le message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-yellow-500 px-6 md:px-16 py-8 text-center text-gray-400">
        <h3 className="text-yellow-400 text-2xl font-extrabold mb-4">
          DDS TECH & SECURITY
        </h3>

        <p>
          © 2026 DDS Tech & Security — Tous droits réservés.
        </p>
      </footer>

      {/* WHATSAPP FLOATING BUTTON */}
      <a
        href="https://wa.me/221787536191"
        className="fixed bottom-6 right-6 bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-5 py-4 rounded-full shadow-2xl"
      >
        WhatsApp
      </a>
    </div>
  );
}
