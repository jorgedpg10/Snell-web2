import { Header } from "@/components/Header";
import { Icon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Isotipo, Logo, LogoFull } from "@/components/Logo";
import { metodologia, nav, site, soluciones } from "@/lib/site";

function SectionHeading({ eyebrow, title, id }: { eyebrow: string; title: React.ReactNode; id: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-bold tracking-tight text-snow sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function Card({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <article className="group rounded-2xl border border-line bg-panel/60 p-7 transition hover:-translate-y-1 hover:border-brand/50">
      <div className="mb-5 inline-flex rounded-xl bg-gradient-to-br from-brand/15 to-brand-2/30 p-3 text-brand">
        <Icon name={icon} className="h-7 w-7" />
      </div>
      <h3 className="mb-2 text-xl font-semibold text-snow">{title}</h3>
      <p className="leading-relaxed text-mute">{text}</p>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd />
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Saltar al contenido
      </a>
      <Header />

      <main id="contenido">
        {/* Hero */}
        <section id="inicio" aria-labelledby="hero-title" className="bg-glow relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-4 py-1.5 text-sm text-mute">
                <span className="h-2 w-2 rounded-full bg-brand" /> {site.tagline}
              </p>
              <h1 id="hero-title" className="text-4xl font-extrabold leading-tight tracking-tight text-snow sm:text-6xl">
                Bienvenido a la <span className="text-gradient">Transformación Digital</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">
                Somos una empresa especialista en <strong className="font-semibold text-snow">desarrollo de software a la medida</strong> en Guayaquil, Ecuador.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#soluciones" className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-ink transition hover:bg-brand-2 hover:text-snow">
                  Ver soluciones <Icon name="arrow" className="h-5 w-5" />
                </a>
                <a href="#contacto" className="rounded-full border border-line px-7 py-3.5 font-semibold text-snow transition hover:border-brand hover:text-brand">
                  Contáctanos
                </a>
              </div>
            </div>

            <div className="relative rounded-3xl border border-line bg-panel/70 p-8 shadow-2xl shadow-brand/10">
              <Isotipo className="mb-6 h-14 w-14" />
              <h2 className="text-2xl font-bold text-snow">Zero Downtime</h2>
              <p className="mt-3 leading-relaxed text-mute">
                Estrategias de despliegue que garantizan el 100% de continuidad operativa de tu negocio.
              </p>
              <div className="mt-8 border-t border-line pt-6">
                <p className="text-gradient text-6xl font-extrabold">100%</p>
                <p className="mt-1 text-sm uppercase tracking-widest text-mute">Soluciones</p>
              </div>
            </div>
          </div>
        </section>

        {/* Soluciones */}
        <section id="soluciones" aria-labelledby="soluciones-title" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading eyebrow="Soluciones" id="soluciones-title" title={<>Nuestras <span className="text-gradient">Soluciones</span></>} />
            <div className="grid gap-6 md:grid-cols-3">
              {soluciones.map((s) => (
                <Card key={s.title} {...s} />
              ))}
            </div>
          </div>
        </section>

        {/* Valores */}
        <section id="valores" aria-labelledby="valores-title" className="border-y border-carbon bg-carbon/40 py-20 sm:py-28">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand">Valores</p>
            <h2 id="valores-title" className="text-3xl font-bold tracking-tight text-snow sm:text-5xl">
              La Calidad y los Valores <span className="text-gradient">no se negocian</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-mute">
              Contamos con un equipo profesional, comprometido, entusiasta y con pensamiento crítico, capaz de ofrecer las mejores soluciones a problemas complejos de empresas y personas.
            </p>
          </div>
        </section>

        {/* Metodología */}
        <section id="metodologia" aria-labelledby="metodologia-title" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading eyebrow="Metodología" id="metodologia-title" title={<>Cómo <span className="text-gradient">trabajamos</span></>} />
            <div className="grid gap-6 md:grid-cols-3">
              {metodologia.map((m) => (
                <Card key={m.title} {...m} />
              ))}
            </div>
          </div>
        </section>

        {/* Cierre */}
        <section aria-labelledby="cierre-title" className="px-4 sm:px-6">
          <div className="bg-glow mx-auto max-w-6xl rounded-3xl border border-line bg-panel/60 px-6 py-16 text-center sm:px-12">
            <h2 id="cierre-title" className="mx-auto max-w-2xl">
              <LogoFull />
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-mute">
              Excelencia, profesionalismo y compromiso para resolver tus desafíos más complejos.
            </p>
            <a href="#contacto" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-ink transition hover:bg-brand-2 hover:text-snow">
              Hablemos de tu proyecto <Icon name="arrow" className="h-5 w-5" />
            </a>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" aria-labelledby="contacto-title" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading eyebrow="Contacto" id="contacto-title" title="Contáctanos" />
            <address className="grid gap-6 not-italic sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
                { icon: "phone", label: "Teléfono", value: site.phone, href: site.phoneHref },
                { icon: "chat", label: "WhatsApp", value: "Escríbenos", href: site.whatsapp, external: true },
                { icon: "pin", label: "Ubicación", value: `${site.city}, ${site.countryName}` },
              ].map((c) => {
                const inner = (
                  <>
                    <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-brand/15 to-brand-2/30 p-3 text-brand">
                      <Icon name={c.icon} />
                    </div>
                    <p className="text-sm uppercase tracking-widest text-mute">{c.label}</p>
                    <p className="mt-1 break-words font-semibold text-snow">{c.value}</p>
                  </>
                );
                const cls = "block rounded-2xl border border-line bg-panel/60 p-6 transition hover:border-brand/50";
                return c.href ? (
                  <a key={c.label} href={c.href} className={cls} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {inner}
                  </a>
                ) : (
                  <div key={c.label} className={cls}>{inner}</div>
                );
              })}
            </address>
          </div>
        </section>
      </main>

      <footer className="border-t border-carbon bg-carbon/30">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row">
          <div className="text-center md:text-left">
            <Logo />
            <p className="mt-2 text-sm text-mute">{site.tagline}</p>
          </div>
          <nav aria-label="Pie de página" className="flex flex-wrap justify-center gap-6">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="text-sm text-mute hover:text-snow">{n.label}</a>
            ))}
          </nav>
          <p className="text-sm text-mute">© {new Date().getFullYear()} Snell</p>
        </div>
      </footer>
    </>
  );
}
