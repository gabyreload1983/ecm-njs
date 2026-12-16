import { site, servicios, pasos, whatsappUrl, mapsUrl } from "@/lib/site";
import { ArrowIcon, WhatsAppIcon, MapPinIcon } from "@/components/icons";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-36 sm:pt-44">
        <p className="mb-6 text-sm font-medium uppercase tracking-[0.18em] text-brand">
          Estudio contable
        </p>
        <h1 className="max-w-4xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl">
          Tus impuestos en orden,
          <br />
          <em className="text-brand">tu tiempo</em> para lo importante.
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
          Asesoramiento contable, impositivo y laboral para monotributistas,
          profesionales, comercios y empresas. Cerca, claro y a tiempo.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-inverse px-6 py-3.5 font-medium text-on-inverse transition-colors hover:bg-brand-dark hover:text-white"
          >
            Hacé tu consulta
            <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center rounded-full border border-line px-6 py-3.5 font-medium transition-colors hover:border-ink"
          >
            Ver servicios
          </a>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionTitle kicker="Servicios" title="Lo que hacemos por vos" />
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {servicios.map((s, i) => (
              <article key={s.titulo} className="bg-paper p-8 transition-colors hover:bg-surface">
                <span className="font-serif text-lg text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{s.titulo}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CÓMO TRABAJAMOS */}
      <section id="como-trabajamos" className="bg-band text-white">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionTitle kicker="Cómo trabajamos" title="Simple, de principio a fin" dark />
          <ol className="mt-14 grid gap-10 sm:grid-cols-3">
            {pasos.map((p, i) => (
              <li key={p.titulo} className="border-t border-white/15 pt-6">
                <span className="font-serif text-4xl text-brand">{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold">{p.titulo}</h3>
                <p className="mt-2 leading-relaxed text-white/60">{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* EL ESTUDIO */}
      <section id="estudio" className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.4fr]">
          <SectionTitle kicker="El estudio" title="Atención personalizada, siempre" />
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              {/* TODO: reemplazar por la presentación real */}
              Somos un estudio contable que acompaña a cada cliente de cerca.
              Nos ocupamos de tus obligaciones impositivas y contables para que
              vos puedas concentrarte en tu trabajo o tu negocio.
            </p>
            <p>
              Te explicamos cada paso sin vueltas, te avisamos antes de cada
              vencimiento y respondemos tus dudas cuando las tenés.
            </p>
            <p className="pt-2 text-base text-ink">
              <span className="font-semibold">{site.contadora}</span>
              <br />
              <span className="text-muted">Contadora Pública · {site.matricula}</span>
            </p>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionTitle kicker="Contacto" title="¿Hablamos?" />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl bg-brand p-8 text-white transition-colors hover:bg-brand-dark sm:p-10"
            >
              <WhatsAppIcon className="h-8 w-8" />
              <div className="mt-16">
                <p className="text-white/70">La forma más rápida</p>
                <p className="mt-1 flex items-center gap-2 text-2xl font-semibold">
                  {site.whatsapp.display}
                  <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </p>
              </div>
            </a>

            <dl className="divide-y divide-line rounded-2xl border border-line p-8 sm:p-10">
              <ContactRow label="Email">
                <a href={`mailto:${site.email}`} className="hover:text-brand">
                  {site.email}
                </a>
              </ContactRow>
              <ContactRow label="Horario">{site.horario}</ContactRow>
              {site.direccion && <ContactRow label="Dirección">{site.direccion}</ContactRow>}
              {mapsUrl && (
                <div className="pt-6">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-medium transition-colors hover:border-ink"
                  >
                    <MapPinIcon className="h-4 w-4 text-brand" />
                    Cómo llegar
                    <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              )}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionTitle({
  kicker,
  title,
  dark = false,
}: {
  kicker: string;
  title: string;
  dark?: boolean;
}) {
  return (
    <div>
      <p className={`text-sm font-medium uppercase tracking-[0.18em] ${dark ? "text-white/50" : "text-muted"}`}>
        {kicker}
      </p>
      <h2 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">{title}</h2>
    </div>
  );
}

function ContactRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:justify-between sm:gap-6">
      <dt className="text-muted">{label}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  );
}
