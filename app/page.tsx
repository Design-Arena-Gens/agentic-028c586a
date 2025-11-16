import Image from "next/image";

const highlights = [
  {
    title: "Une vitrine panafricaine",
    description:
      "Exposez vos produits et services à une audience panafricaine engagée, prête à acheter local et responsable."
  },
  {
    title: "Outils pensés pour vous",
    description:
      "Gestion des stocks, paiements sécurisés et analytics en un seul endroit pour propulser votre activité."
  },
  {
    title: "Communauté d’entrepreneurs",
    description:
      "Connectez-vous avec artisans, commerçants et créateurs pour collaborer, apprendre et grandir ensemble."
  }
];

const roadmap = [
  {
    stage: "Lancement de la liste d’attente",
    status: "Ouvert",
    description:
      "Rejoignez la communauté fondatrice pour bénéficier d’un accès prioritaire et d’avantages exclusifs."
  },
  {
    stage: "Ouverture de la marketplace",
    status: "Bientôt",
    description:
      "Référencement des premières boutiques et mise en ligne des outils de gestion pour les vendeurs."
  },
  {
    stage: "Application mobile",
    status: "Très bientôt",
    description:
      "Disponibilité sur Google Play pour connecter acheteurs et vendeurs partout, même en déplacement."
  }
];

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-hero-gradient">
      <div className="absolute inset-0 -z-10 opacity-40">
        <Image
          src="/world-grid.svg"
          alt=""
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-16">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-dawn/90 text-lg font-semibold text-night shadow-lg shadow-dawn/40">
              M
            </span>
            <div>
              <p className="text-lg font-semibold uppercase tracking-[0.28em] text-sand">
                MayimavaStore
              </p>
              <p className="text-sm text-sand/70">
                La marketplace panafricaine qui connecte le continent
              </p>
            </div>
          </div>
          <a
            href="https://www.mayimavastore.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-sand/30 px-5 py-2 text-sm font-medium text-sand transition hover:border-sand/60 hover:bg-sand hover:text-night md:flex"
          >
            Rejoindre la liste d’attente
          </a>
        </header>

        <div className="grid flex-1 grid-cols-1 items-center gap-12 py-12 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="flex flex-col gap-8">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-sand/30 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sand/80">
              🌍 MayimavaStore arrive bientôt
            </span>
            <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
              Déployez votre talent sur la marketplace panafricaine
            </h1>
            <p className="max-w-xl text-base text-sand/80 md:text-lg">
              Artisans, commerçants, créateurs ou entrepreneurs : rejoignez un
              écosystème pensé pour booster votre activité, sécuriser vos
              ventes et faire rayonner l’excellence africaine partout dans le
              monde.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="https://www.mayimavastore.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-dawn px-8 py-3 text-base font-semibold text-night shadow-[0_10px_30px_rgba(253,95,0,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(253,95,0,0.28)]"
              >
                Rejoindre la liste d’attente
              </a>
              <span className="flex items-center gap-2 rounded-full border border-sand/20 bg-white/5 px-4 py-3 text-sm text-sand/70">
                Disponible très bientôt sur{" "}
                <span className="font-semibold text-white">Google Play</span>
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 text-sm text-sand/70 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-3xl font-semibold text-white">
                  +20 pays ciblés
                </p>
                <p>Un réseau de clients en pleine expansion.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-3xl font-semibold text-white">Paiements sécurité</p>
                <p>Solutions locales et internationales intégrées.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-3xl font-semibold text-white">Support dédié</p>
                <p>Accompagnement personnalisé pour chaque vendeur.</p>
              </div>
            </div>
          </div>

          <div className="relative flex h-full items-center justify-center">
            <div className="relative w-full max-w-md rounded-[32px] border border-white/5 bg-white/10 p-8 text-sand/90 shadow-[0_25px_60px_rgba(10,31,51,0.55)] backdrop-blur">
              <div className="rounded-3xl border border-white/10 bg-night/60 p-6">
                <h2 className="text-xl font-semibold text-white">
                  Devenez pionnier de MayimavaStore
                </h2>
                <p className="mt-2 text-sm text-sand/70">
                  Laissez-nous votre e-mail pour accéder aux coulisses, aux
                  ressources exclusives et à la roadmap produit.
                </p>
                <form
                  className="mt-6 flex flex-col gap-3"
                  action="https://www.mayimavastore.com"
                  method="get"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Votre e-mail professionnel"
                    className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-sand/50 focus:border-dawn focus:outline-none focus:ring-2 focus:ring-dawn/60"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-sand px-6 py-3 text-sm font-semibold text-night transition hover:bg-white"
                  >
                    Réserver ma place
                  </button>
                </form>

                <div className="mt-6 flex items-center gap-3 text-xs text-sand/60">
                  <span className="inline-flex h-2 w-2 rounded-full bg-sky/80" />
                  <p>
                    Accès anticipé, conseils business et informations sur les
                    lancements par e-mail.
                  </p>
                </div>
              </div>
              <div className="absolute -left-8 top-6 hidden h-12 w-12 rotate-12 items-center justify-center rounded-2xl border border-white/10 bg-dawn/90 font-semibold text-night shadow-lg shadow-dawn/40 sm:flex">
                🚀
              </div>
            </div>
          </div>
        </div>

        <section className="mt-8 grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_15px_35px_rgba(10,31,51,0.45)] backdrop-blur"
            >
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm text-sand/70">{item.description}</p>
            </article>
          ))}
        </section>

        <section className="mt-16 rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-[0_25px_60px_rgba(10,31,51,0.55)] backdrop-blur-lg">
          <h2 className="text-2xl font-semibold text-white">Feuille de route</h2>
          <p className="mt-2 text-sm text-sand/70">
            Nous construisons une plateforme robuste, inclusive et adaptée à la
            réalité du terrain. Voici ce qui arrive ensuite.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {roadmap.map((item) => (
              <div
                key={item.stage}
                className="relative rounded-3xl border border-sand/10 bg-night/60 p-6"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sand/40">
                  {item.status}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-white">
                  {item.stage}
                </h3>
                <p className="mt-3 text-sm text-sand/70">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-16 flex flex-col gap-6 border-t border-white/10 py-6 text-sm text-sand/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} MayimavaStore. Tous droits réservés.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.mayimavastore.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              Liste d’attente
            </a>
            <a
              href="mailto:hello@mayimavastore.com"
              className="underline-offset-4 hover:underline"
            >
              Contact
            </a>
          </div>
        </footer>
      </section>
    </main>
  );
}
