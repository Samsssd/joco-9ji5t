import {
  Play,
  Clapperboard,
  BookOpen,
  Images,
  Sparkles,
  Calendar,
  Tv,
  Share2,
  ArrowRight,
  Quote,
  Star,
  Flame,
} from "lucide-react";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#FAF3E0] text-[#1A1A1A] font-sans antialiased overflow-x-hidden">
      {/* HERO */}
      <section className="relative px-6 pt-12 pb-24 md:px-10 md:pt-16 md:pb-32">
        {/* texture / torn paper backdrop */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #1A1A1A 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
        />

        <div className="relative mx-auto max-w-6xl">
          {/* eyebrow */}
          <div className="flex items-center gap-3">
            <span className="inline-flex h-2.5 w-2.5 rotate-45 bg-[#8B1A1A]" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B1A1A]">
              Site fan non officiel · Éric &amp; Ramzy
            </span>
          </div>

          {/* headline */}
          <h1 className="mt-6 font-anton text-[clamp(2.75rem,9vw,7.5rem)] leading-[0.88] uppercase tracking-tight text-[#1A1A1A]">
            Tout Éric
            <br />
            <span className="text-[#8B1A1A]">et Ramzy.</span>{" "}
            <span className="inline-block -rotate-2 bg-[#F4C430] px-3 py-1 text-[#1A1A1A]">
              Au même
            </span>
            <br />
            endroit.{" "}
            <span className="relative inline-block text-[#2E86DE]">
              Enfin.
              <svg
                aria-hidden
                viewBox="0 0 200 20"
                className="absolute -bottom-2 left-0 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 14 C 50 4, 150 4, 198 12"
                  fill="none"
                  stroke="#2E86DE"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {/* subheadline + ctas, asymmetric grid */}
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
            <p className="md:col-span-7 md:col-start-1 text-lg md:text-xl leading-relaxed text-[#1A1A1A]/80 max-w-2xl">
              Des sketchs cultes en vidéo, une biographie truffée d&apos;anecdotes
              et une galerie de photos rares. Le duo comique le plus généreux de
              France méritait un site à la hauteur.
            </p>

            <div className="md:col-span-5 md:col-start-8 flex flex-col items-start gap-4 md:pt-2">
              <a
                href="#experience"
                className="group inline-flex items-center gap-3 bg-[#1A1A1A] text-[#FAF3E0] px-7 py-4 font-bold uppercase tracking-wide text-sm transition-transform duration-300 hover:-translate-y-0.5 hover:rotate-[-0.5deg] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E86DE]"
              >
                <Play className="h-5 w-5 fill-current" />
                Explorer les sketchs
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#benefits"
                className="group inline-flex items-center gap-3 border-2 border-[#1A1A1A] text-[#1A1A1A] px-7 py-4 font-bold uppercase tracking-wide text-sm transition-colors duration-300 hover:bg-[#F4C430] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E86DE]"
              >
                <BookOpen className="h-5 w-5" />
                Découvrir leur histoire
              </a>
            </div>
          </div>

          {/* vintage TV signature card */}
          <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-12 items-end gap-6">
            <div className="md:col-span-8 md:col-start-1">
              <div className="relative rounded-[2rem] border-[6px] border-[#1A1A1A] bg-[#1A1A1A] p-3 shadow-[8px_8px_0_0_#8B1A1A]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-[#2E86DE] via-[#1A1A1A] to-[#8B1A1A]">
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(0deg, rgba(250,243,224,0.15) 0px, rgba(250,243,224,0.15) 1px, transparent 1px, transparent 3px)",
                    }}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                    <Tv className="h-10 w-10 text-[#F4C430] mb-3" />
                    <p className="font-anton uppercase text-2xl md:text-4xl text-[#FAF3E0] leading-none">
                      Le duo
                      <br />
                      le plus culte
                    </p>
                    <p className="mt-3 text-xs uppercase tracking-[0.3em] text-[#F4C430]">
                      En direct du canapé
                    </p>
                  </div>

                  {/* CULT stamp */}
                  <div className="absolute -top-4 -right-3 rotate-[14deg]">
                    <div className="relative grid place-items-center h-20 w-20 rounded-full border-[3px] border-[#F4C430] text-[#F4C430] bg-[#8B1A1A]/80 backdrop-blur-sm">
                      <span className="font-anton uppercase text-xl leading-none tracking-wider">
                        CULT
                      </span>
                      <span className="absolute inset-0 rounded-full ring-2 ring-[#F4C430]/40 ring-offset-2 ring-offset-transparent" />
                    </div>
                  </div>
                </div>
                {/* TV legs */}
                <div className="mt-3 flex items-center justify-between px-2">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#F4C430]" />
                    <span className="h-2 w-2 rounded-full bg-[#FAF3E0]/40" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#FAF3E0]/60">
                    Chaîne du fan
                  </span>
                </div>
              </div>
            </div>

            {/* floating post-it */}
            <aside className="md:col-span-4 md:col-start-9 relative">
              <div className="rotate-[2deg] bg-[#F4C430] p-5 border border-[#1A1A1A]/15 shadow-[4px_4px_0_0_#1A1A1A]">
                <Quote className="h-5 w-5 text-[#8B1A1A] mb-2" />
                <p className="text-sm font-semibold leading-snug text-[#1A1A1A]">
                  « On ne cite plus Éric et Ramzy, on les respire. Ce site, c&apos;est
                  l&apos;oxygène du fan. »
                </p>
                <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-[#1A1A1A]/60">
                  — Un fan, probablement vous
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section
        id="benefits"
        className="relative px-6 py-20 md:px-10 md:py-28 bg-[#1A1A1A] text-[#FAF3E0]"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#F4C430]">
                <Sparkles className="h-4 w-4" />
                Le fan club
              </span>
              <h2 className="mt-5 font-anton uppercase text-[clamp(2rem,6vw,4rem)] leading-[0.9]">
                Un seul site
                <br />
                pour{" "}
                <span className="text-[#F4C430]">tout le duo</span>
              </h2>
            </div>
            <div className="md:col-span-6 md:col-start-7 md:pt-6">
              <p className="text-lg leading-relaxed text-[#FAF3E0]/80">
                Plus besoin de fouiller quinze onglets pour retrouver un sketch,
                une anecdote ou une photo. Tagrandmerelareinedesputes45
                centralise et met en valeur l&apos;intégralité de l&apos;héritage
                comique d&apos;Éric et Ramzy.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: Clapperboard,
                title: "Collection de sketchs en vidéo",
                body: "Tous les sketchs cultes réunis, classés et prêts à être (re)regardés en un clic. De « Tagrandmerelareinedesputes » aux perles oubliées.",
                proof: "Catalogue alimenté par la table sketches, enrichi et organisé par l'administrateur du site.",
                accent: "#F4C430",
              },
              {
                icon: BookOpen,
                title: "Biographie annotée",
                body: "Le parcours complet d'Éric et Ramzy, des débuts à aujourd'hui, avec anecdotes, contextes et coulisses que vous ne trouverez pas sur Wikipédia.",
                proof: "Contenu structuré issu de la table biographie, mis à jour régulièrement.",
                accent: "#2E86DE",
              },
              {
                icon: Images,
                title: "Galerie photo rare",
                body: "Photos de scène, coulisses, instants captés : une galerie qui respire l'énergie du duo et complète l'expérience vidéo.",
                proof: "Galerie gérée via le module de stockage, alimentée en continu par l'administrateur.",
                accent: "#8B1A1A",
              },
            ].map((item, i) => (
              <article
                key={i}
                className="group relative bg-[#FAF3E0] text-[#1A1A1A] p-6 md:p-7 transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-0.6deg] focus-within:-translate-y-1"
                style={{
                  transform: `rotate(${i % 2 === 0 ? "0.4deg" : "-0.4deg"})`,
                }}
              >
                <div
                  className="absolute -top-3 -left-3 grid place-items-center h-12 w-12 border-2 border-[#1A1A1A] bg-[#FAF3E0]"
                  style={{ backgroundColor: item.accent }}
                >
                  <item.icon className="h-6 w-6 text-[#1A1A1A]" />
                </div>

                <h3 className="mt-6 font-anton uppercase text-2xl leading-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#1A1A1A]/80">
                  {item.body}
                </p>

                <div className="mt-5 border-t-2 border-dashed border-[#1A1A1A]/20 pt-4">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#1A1A1A]/50">
                    Preuve
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#1A1A1A]/70">
                    {item.proof}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="relative px-6 py-20 md:px-10 md:py-28 bg-[#FAF3E0]"
      >
        {/* torn paper texture */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #1A1A1A 1px, transparent 0)",
            backgroundSize: "18px 18px",
          }}
        />

        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#8B1A1A]">
                <Flame className="h-4 w-4" />
                Plongée dans l&apos;univers
              </span>
              <h2 className="mt-5 font-anton uppercase text-[clamp(2rem,6vw,4rem)] leading-[0.9] max-w-3xl">
                Une navigation qui respire le{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">rythme</span>
                  <span className="absolute inset-x-0 bottom-1 h-3 -z-0 bg-[#F4C430]" />
                </span>{" "}
                du duo
              </h2>
            </div>
            <p className="md:max-w-sm text-base leading-relaxed text-[#1A1A1A]/75">
              Le site n&apos;est pas un annuaire. C&apos;est une expérience : on
              entre par un sketch, on glisse vers une anecdote, on finit par
              partager une photo. Tout est pensé pour prolonger le plaisir.
            </p>
          </div>

          {/* Dominant sketch player mock */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8">
              <div className="relative rounded-[1.5rem] border-[6px] border-[#1A1A1A] bg-[#1A1A1A] p-2.5 shadow-[10px_10px_0_0_#8B1A1A]">
                <div className="relative aspect-video overflow-hidden rounded-[1rem] bg-gradient-to-br from-[#8B1A1A] via-[#1A1A1A] to-[#2E86DE]">
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(0deg, rgba(250,243,224,0.18) 0px, rgba(250,243,224,0.18) 1px, transparent 1px, transparent 3px)",
                    }}
                  />
                  <button
                    type="button"
                    className="absolute inset-0 grid place-items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E86DE]"
                    aria-label="Lire le sketch culte"
                  >
                    <span className="grid place-items-center h-16 w-16 md:h-20 md:w-20 rounded-full bg-[#F4C430] text-[#1A1A1A] transition-transform duration-300 hover:scale-110">
                      <Play className="h-7 w-7 md:h-9 md:w-9 fill-current" />
                    </span>
                  </button>

                  {/* CULT stamp */}
                  <div className="absolute top-3 right-3 rotate-[12deg]">
                    <div className="grid place-items-center h-16 w-16 rounded-full border-[3px] border-[#F4C430] text-[#F4C430] bg-[#8B1A1A]/70 backdrop-blur-sm">
                      <span className="font-anton uppercase text-base leading-none tracking-wider">
                        CULT
                      </span>
                    </div>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                    <div>
                      <p className="font-anton uppercase text-lg md:text-xl text-[#FAF3E0] leading-none">
                        Tagrandmerelareinedesputes
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-[#F4C430]">
                        Sketch culte · 2009
                      </p>
                    </div>
                    <span className="hidden md:inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#FAF3E0]/70 bg-[#1A1A1A]/50 px-2 py-1">
                      <Calendar className="h-3 w-3" /> Contexte inclus
                    </span>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#1A1A1A]/60 max-w-xl">
                Affichage optimisé depuis la table sketches avec
                métadonnées contextuelles. Sous-titres et transcriptions
                disponibles pour chaque sketch.
              </p>
            </div>

            {/* floating anecdote post-its */}
            <aside className="md:col-span-4 flex flex-col gap-5">
              <div className="rotate-[2.5deg] bg-[#F4C430] p-5 border border-[#1A1A1A]/15 shadow-[5px_5px_0_0_#1A1A1A]">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#8B1A1A] font-bold">
                  Anecdote
                </p>
                <p className="mt-2 text-sm font-semibold leading-snug text-[#1A1A1A]">
                  La biographie se lit comme un récit, par étapes de carrière,
                  avec des encadrés qui surgissent au bon moment.
                </p>
              </div>
              <div className="rotate-[-2deg] bg-[#FAF3E0] p-5 border-2 border-[#1A1A1A] shadow-[5px_5px_0_0_#2E86DE]">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#2E86DE] font-bold">
                  Scrapbook
                </p>
                <p className="mt-2 text-sm font-semibold leading-snug text-[#1A1A1A]">
                  Les photos s&apos;affichent dans une grille décalée, façon
                  album souvenir, où chaque clic ouvre l&apos;image en pleine
                  résolution.
                </p>
              </div>
              <div className="rotate-[1.5deg] bg-[#8B1A1A] p-5 text-[#FAF3E0] shadow-[5px_5px_0_0_#1A1A1A]">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#F4C430] font-bold">
                  Lecture
                </p>
                <p className="mt-2 text-sm font-semibold leading-snug">
                  Les vidéos s&apos;ouvrent en grand, sans distraction. Titre,
                  contexte et année accompagnent chaque sketch.
                </p>
              </div>
            </aside>
          </div>

          {/* three experience items */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Play,
                title: "Lecteur de sketchs mis en avant",
                body: "Les vidéos s'ouvrent en grand, sans distraction. Titre, contexte et année accompagnent chaque sketch pour resituer le moment comique.",
                proof: "Affichage optimisé depuis la table sketches avec métadonnées contextuelles.",
              },
              {
                icon: BookOpen,
                title: "Parcours biographique chronologique",
                body: "La biographie se lit comme un récit, par étapes de carrière, avec des encadrés d'anecdotes qui surgissent au bon moment.",
                proof: "Structure narrative construite à partir de la table biographie et de ses champs anecdotiques.",
              },
              {
                icon: Images,
                title: "Galerie en mode scrapbook",
                body: "Les photos s'affichent dans une grille décalée, façon album souvenir, où chaque clic ouvre l'image en pleine résolution.",
                proof: "Stockage et affichage gérés via le module storage de l'application.",
              },
            ].map((item, i) => (
              <article
                key={i}
                className="relative border-2 border-[#1A1A1A] bg-[#FAF3E0] p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="absolute -top-3 left-5 bg-[#1A1A1A] text-[#F4C430] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em]">
                  0{i + 1}
                </span>
                <item.icon className="h-7 w-7 text-[#8B1A1A]" />
                <h3 className="mt-4 font-anton uppercase text-xl leading-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#1A1A1A]/80">
                  {item.body}
                </p>
                <p className="mt-4 text-[11px] leading-snug text-[#1A1A1A]/55 border-t border-dashed border-[#1A1A1A]/25 pt-3">
                  {item.proof}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section
        id="proof"
        className="relative px-6 py-20 md:px-10 md:py-28 bg-[#8B1A1A] text-[#FAF3E0]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #FAF3E0 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-6">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#F4C430]">
                <Star className="h-4 w-4 fill-[#F4C430]" />
                Preuves par l&apos;exemple
              </span>
              <h2 className="mt-5 font-anton uppercase text-[clamp(2rem,6vw,4rem)] leading-[0.9]">
                Ce qui rend ce duo{" "}
                <span className="text-[#F4C430]">inoubliable</span>
              </h2>
            </div>
            <div className="md:col-span-5 md:col-start-8 md:pt-6">
              <p className="text-lg leading-relaxed text-[#FAF3E0]/85">
                Les chiffres et les références parlent d&apos;elles-mêmes. Voici
                pourquoi ce site existe et pourquoi il restera dans les favoris
                de toute une communauté.
              </p>
            </div>
          </div>

          {/* big stats row */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { n: "20+", l: "Ans de carrière" },
              { n: "1", l: "Duo comique" },
              { n: "∞", l: "Répliques cultes" },
              { n: "100%", l: "Pensé pour les fans" },
            ].map((s, i) => (
              <div
                key={i}
                className="border-2 border-[#F4C430]/40 p-5 bg-[#1A1A1A]/20"
              >
                <p className="font-anton uppercase text-4xl md:text-5xl text-[#F4C430] leading-none">
                  {s.n}
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-[#FAF3E0]/70">
                  {s.l}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "Des sketchs devenus culture pop",
                body: "« Tagrandmerelareinedesputes », « Les Segpa », les apparitions télé : des moments repris en chœur par des générations de fans et désormais rassemblés ici.",
                proof: "Sélection éditoriale issue de la table sketches, validée par l'administrateur du site.",
              },
              {
                title: "Un parcours de plus de vingt ans",
                body: "Du stand-up aux scènes les plus grandes, la biographie retrace deux décennies de scène, de télé et de cinéma, anecdote par anecdote.",
                proof: "Données biographiques structurées et vérifiées dans la table biographie.",
              },
              {
                title: "Un site pensé, maintenu et enrichi",
                body: "Le contenu n'est pas figé. L'administrateur ajoute régulièrement des sketchs, des photos et des anecdotes pour que le site vive avec la communauté.",
                proof: "Architecture Supabase en place : tables sketches et biographie actives, stockage opérationnel.",
              },
            ].map((item, i) => (
              <article
                key={i}
                className="relative bg-[#FAF3E0] text-[#1A1A1A] p-6 md:p-7 shadow-[6px_6px_0_0_#1A1A1A]"
              >
                <div className="flex items-center gap-2">
                  <span className="font-anton uppercase text-3xl text-[#8B1A1A]">
                    0{i + 1}
                  </span>
                  <span className="h-px flex-1 bg-[#1A1A1A]/20" />
                  <Star className="h-4 w-4 fill-[#F4C430] text-[#F4C430]" />
                </div>
                <h3 className="mt-4 font-anton uppercase text-xl leading-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#1A1A1A]/80">
                  {item.body}
                </p>
                <p className="mt-4 text-[11px] leading-snug text-[#1A1A1A]/55 border-t border-dashed border-[#1A1A1A]/25 pt-3">
                  {item.proof}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="cta"
        className="relative px-6 py-20 md:px-10 md:py-28 bg-[#F4C430]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #1A1A1A 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="relative mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#8B1A1A]">
            <Share2 className="h-4 w-4" />
            À partager sans modération
          </span>

          <h2 className="mt-6 font-anton uppercase text-[clamp(2.25rem,7vw,5rem)] leading-[0.9] text-[#1A1A1A]">
            Faites découvrir le site
            <br />
            à un{" "}
            <span className="relative inline-block">
              <span className="relative z-10">autre fan</span>
              <span className="absolute inset-x-0 bottom-1 h-4 -z-0 bg-[#8B1A1A]/30" />
            </span>
          </h2>

          <p className="mt-6 mx-auto max-w-2xl text-lg leading-relaxed text-[#1A1A1A]/80">
            Le plaisir d&apos;un sketch est décuplé quand on le partage. Envoyez
            le lien à un ami qui cite Éric et Ramzy au quotidien.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/"
              className="group inline-flex items-center gap-3 bg-[#1A1A1A] text-[#FAF3E0] px-8 py-4 font-bold uppercase tracking-wide text-sm transition-transform duration-300 hover:-translate-y-0.5 hover:rotate-[-0.5deg] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E86DE]"
            >
              <Share2 className="h-5 w-5" />
              Partager le site
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-3 border-2 border-[#1A1A1A] text-[#1A1A1A] px-8 py-4 font-bold uppercase tracking-wide text-sm transition-colors duration-300 hover:bg-[#1A1A1A] hover:text-[#FAF3E0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E86DE]"
            >
              <Play className="h-5 w-5 fill-current" />
              Revoir un sketch
            </a>
          </div>

          {/* signature stamp */}
          <div className="mt-14 flex items-center justify-center">
            <div className="rotate-[-6deg] grid place-items-center h-24 w-24 rounded-full border-[4px] border-[#8B1A1A] text-[#8B1A1A]">
              <span className="font-anton uppercase text-lg leading-none tracking-wider text-center">
                CULT
                <br />
                <span className="text-[10px] tracking-[0.3em]">ÉRIC &amp; RAMZY</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
