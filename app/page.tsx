/* eslint-disable @next/next/no-img-element */
import {
  Apple, Smartphone, Globe, Repeat, FlaskConical, GitBranch,
  Mail, Phone, MapPin, MessageCircle, ArrowRight, ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { btnOutline, btnPrimary, links } from "@/lib/ui";

function Eyebrow({ children, dark }: { children: string; dark?: boolean }) {
  return (
    <p className={`mb-3 flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.2em] ${dark ? "text-primary" : "text-primary-strong"}`}>
      <span className={`h-0.5 w-8 ${dark ? "bg-primary" : "bg-primary-strong"}`} />
      {children}
    </p>
  );
}

function Card({ icon: Icon, title, text, dark }: { icon: LucideIcon; title: string; text: string; dark?: boolean }) {
  return (
    <article
      className={`group rounded-xl border p-8 transition hover:-translate-y-1 ${dark ? "hover:border-primary" : "hover:border-primary-strong"} ${
        dark ? "border-on-graphite/10 bg-graphite-soft" : "border-border bg-card shadow-sm"
      }`}
    >
      <div className="mb-6 grid h-14 w-14 place-items-center rounded-lg bg-primary text-primary-foreground">
        <Icon className="h-7 w-7" aria-hidden />
      </div>
      <h3 className={`font-display text-2xl font-bold ${dark ? "text-on-graphite" : "text-foreground"}`}>{title}</h3>
      <p className={`mt-3 leading-relaxed ${dark ? "text-on-graphite-muted" : "text-muted-foreground"}`}>{text}</p>
    </article>
  );
}

const contactos = [
  { icon: Mail, label: "Correo", value: "contacto@snell.com.ec", href: "mailto:contacto@snell.com.ec" },
  { icon: Phone, label: "Teléfono", value: "+593 991 273 373", href: "tel:+593991273373" },
  { icon: MessageCircle, label: "WhatsApp", value: "Escríbenos", href: "https://wa.me/593991273373" },
  { icon: MapPin, label: "Ubicación", value: "Guayaquil, Ecuador" },
];

export default function Home() {
  return (
    <div className="font-sans">
      <JsonLd />
      <Header />

      <main>
        {/* Hero */}
        <section id="inicio" className="relative overflow-hidden bg-graphite pt-16 grid-lines lg:pt-28">
          <img
            src="/snell-isotipo.webp"
            alt=""
            aria-hidden
            className="pointer-events-none absolute -right-24 top-1/2 hidden w-[520px] -translate-y-1/2 opacity-20 lg:block"
          />
          <div className="relative mx-auto max-w-6xl px-5 py-28 md:py-40">
            <Eyebrow>Software desde otra óptica</Eyebrow>
            <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight text-on-graphite md:text-6xl">
              Bienvenido a la <span className="text-primary">Transformación Digital</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-on-graphite-muted">
              Somos una empresa especialista en desarrollo de software a la medida.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#soluciones" className={btnPrimary}>
                Ver soluciones <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a href="#contacto" className={btnOutline}>
                Contáctanos
              </a>
            </div>
          </div>
        </section>

        {/* Zero downtime */}
        <section className="bg-primary">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-14 md:flex-row md:items-center">
            <ShieldCheck className="h-14 w-14 shrink-0 text-primary-foreground" aria-hidden />
            <div>
              <h2 className="font-display text-3xl font-bold text-primary-foreground">Zero Downtime</h2>
              <p className="mt-2 text-lg text-primary-foreground/85">
                Implementamos estrategias de despliegue que aseguran 100% de continuidad operativa.
              </p>
            </div>
            <span className="font-display text-6xl font-bold text-primary-foreground md:ml-auto">100%</span>
          </div>
        </section>

        {/* Soluciones */}
        <section id="soluciones" className="scroll-mt-16 bg-muted py-24 lg:scroll-mt-28">
          <div className="mx-auto max-w-6xl px-5">
            <Eyebrow>Soluciones</Eyebrow>
            <h2 className="mb-12 font-display text-3xl font-bold text-foreground md:text-4xl">Nuestras Soluciones</h2>
            <div className="grid gap-6 md:grid-cols-3">
              <Card icon={Apple} title="Apps iOS" text="Aplicaciones móviles nativas con alto rendimiento y experiencia premium." />
              <Card icon={Smartphone} title="Apps Android" text="Desarrollo mobile optimizado para una amplia variedad de dispositivos." />
              <Card icon={Globe} title="Apps Web" text="Aplicaciones web modernas, escalables y completamente responsivas." />
            </div>
          </div>
        </section>

        {/* Valores */}
        <section id="valores" className="scroll-mt-16 bg-background py-24 lg:scroll-mt-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
            <div>
              <Eyebrow>Valores</Eyebrow>
              <h2 className="font-display text-3xl font-bold leading-tight text-foreground md:text-5xl">
                La Calidad y los Valores <span className="border-b-4 border-primary-strong">no se negocian</span>
              </h2>
            </div>
            <p className="border-l-4 border-primary-strong pl-6 text-lg leading-relaxed text-muted-foreground">
              Somos un equipo profesional, comprometido, entusiasta y, sobre todo, con un sentido crítico capaz de
              ofrecer las mejores soluciones ante problemas complejos de empresas y personas.
            </p>
          </div>
        </section>

        {/* Metodología */}
        <section id="metodologia" className="scroll-mt-16 bg-graphite py-24 lg:scroll-mt-28">
          <div className="mx-auto max-w-6xl px-5">
            <Eyebrow dark>Metodología</Eyebrow>
            <h2 className="mb-12 font-display text-3xl font-bold text-on-graphite md:text-4xl">Cómo trabajamos</h2>
            <div className="grid gap-6 md:grid-cols-3">
              <Card dark icon={Repeat} title="Scrum" text="Somos expertos aplicando Scrum de manera rigurosa y eficaz." />
              <Card dark icon={FlaskConical} title="Pruebas Automatizadas" text="Unitarias, Integración y E2E para asegurar calidad y estabilidad." />
              <Card dark icon={GitBranch} title="CI/CD" text="Pipelines profesionales que aceleran entregas y minimizan errores." />
            </div>
          </div>
        </section>

        {/* Cierre */}
        <section className="bg-muted py-24 text-center">
          <div className="mx-auto max-w-3xl px-5">
            <img src="/snell-isotipo.webp" alt="" aria-hidden width={64} height={64} loading="lazy" className="mx-auto mb-6 h-16 w-16 rounded-lg" />
            <h2 className="font-display text-4xl font-bold text-foreground md:text-5xl">Snell</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Excelencia, profesionalismo y compromiso para ayudarte a resolver los retos más complejos.
            </p>
            <a href="#contacto" className={`${btnPrimary} mt-8`}>
              Hablemos de tu proyecto <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="scroll-mt-16 bg-background py-24 lg:scroll-mt-28">
          <div className="mx-auto max-w-6xl px-5">
            <Eyebrow>Contacto</Eyebrow>
            <h2 className="mb-12 font-display text-3xl font-bold text-foreground md:text-4xl">Contáctanos</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {contactos.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <>
                    <Icon className="mb-4 h-7 w-7 text-primary-strong" aria-hidden />
                    <p className="text-sm uppercase tracking-wider text-muted-foreground">{label}</p>
                    <p className="mt-1 break-words font-display text-lg font-semibold text-foreground">{value}</p>
                  </>
                );
                const cls = "block min-w-0 rounded-xl border border-border bg-card p-6 transition hover:border-primary-strong";
                return href ? (
                  <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>
                    {inner}
                  </a>
                ) : (
                  <address key={label} className={`${cls} not-italic`}>
                    {inner}
                  </address>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-graphite">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 md:flex-row">
          <div className="text-center md:text-left">
            <img src="/snell-logo-full.webp" alt="Snell" width={900} height={381} loading="lazy" className="mx-auto h-14 w-auto md:mx-0 lg:h-28" />
            <p className="text-sm text-on-graphite-muted">Software desde otra óptica</p>
          </div>
          <nav aria-label="Pie de página" className="flex flex-wrap justify-center gap-6">
            {links.map(([l, h]) => (
              <a key={h} href={h} className="text-sm text-on-graphite-muted hover:text-primary">
                {l}
              </a>
            ))}
          </nav>
          <p className="text-xs text-on-graphite-muted">© {new Date().getFullYear()} Snell</p>
        </div>
      </footer>
    </div>
  );
}
