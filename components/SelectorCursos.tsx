import Link from "next/link";
import { Curso } from "@/lib/types";
import { ArrowRight, Clock, GraduationCap, Layers, BadgeCheck } from "lucide-react";

type CursoConProgreso = {
  curso: Curso;
  completados?: number;
  total: number;
};

export default function SelectorCursos({ cursos, autenticado }: { cursos: CursoConProgreso[]; autenticado: boolean }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <header className="rounded-3xl bg-[linear-gradient(145deg,#070b2f,#351176)] px-6 py-10 text-white sm:px-10 sm:py-14">
        <p className="text-sm font-black uppercase tracking-wide text-[#dda632]">
          Alianza Índigo Neurodivergente A.C.
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-black leading-tight sm:text-5xl">Academia Índigo</h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/90">Formación especializada en neurodivergencia, inclusión, accesibilidad y desarrollo profesional. Elige el programa que se adapte a tus objetivos.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#programas" className="inline-flex min-h-12 items-center rounded-xl bg-white px-5 text-sm font-bold text-[#351176]">Explorar programas <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></a>
          {!autenticado && <Link href="/login" className="inline-flex min-h-12 items-center rounded-xl border border-white/50 px-5 text-sm font-bold text-white">Iniciar sesión</Link>}
          <a href="https://ceni.lat" className="inline-flex min-h-12 items-center rounded-xl border border-white/50 px-5 text-sm font-bold text-white">Portal CENI</a>
        </div>
      </header>

      <section id="programas" aria-labelledby="programas-titulo" className="mt-10 scroll-mt-24">
        <h2 id="programas-titulo" className="font-serif text-3xl font-black text-[#070b2f]">Cursos y diplomados disponibles</h2>
        <p className="mt-2 text-[#4a4568]">{autenticado ? "Tu progreso se guarda por separado en cada programa." : "Consulta el temario y los detalles de cada programa antes de acceder."}</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
        {cursos.map(({ curso, completados = 0, total }) => {
          const porcentaje = total > 0 ? Math.round((completados / total) * 100) : 0;
          return (
            <div key={curso.id} className="flex flex-col">
              <Link
                href={autenticado ? `/${curso.slug}` : (curso.landing ?? `/login?callbackUrl=/${curso.slug}`)}
                className="group flex flex-1 flex-col rounded-2xl border border-[#e5def4] bg-white p-7 shadow-sm transition-colors hover:border-[#4b18a8]"
              >
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3eefc] px-3 py-1 text-xs font-black uppercase tracking-wide text-[#4b18a8]">
                    <GraduationCap className="h-3.5 w-3.5" /> {curso.nivel}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-black text-[#070b2f] group-hover:text-[#4b18a8]">
                  {curso.titulo}
                </h3>
                {curso.subtitulo && (
                  <p className="mt-1 text-sm font-semibold text-[#4b18a8]">{curso.subtitulo}</p>
                )}
                <p className="mt-3 flex-1 text-sm text-[#4a4568]">{curso.descripcion}</p>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-[#6c6690]">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-4 w-4 text-[#4b18a8]" /> {total} módulos
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[#4b18a8]" /> {curso.duracion}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BadgeCheck className="h-4 w-4 text-[#4b18a8]" /> {curso.dirigidoA}
                  </span>
                </div>

                {autenticado && <div className="mt-5">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#f1f0f4]">
                    <div
                      className="h-full rounded-full bg-[#dda632]"
                      style={{ width: `${porcentaje}%` }}
                    />
                  </div>
                  <p className="mt-2 text-xs font-bold text-[#6c6690]">
                    {completados} / {total} módulos aprobados
                  </p>
                </div>}

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-black uppercase text-[#4b18a8]">
                  {autenticado ? (completados > 0 ? "Continuar" : "Entrar al programa") : "Ver programa y temario"} <ArrowRight className="h-4 w-4" />
                </span>
              </Link>

              {autenticado && curso.landing && (
                <a
                  href={curso.landing}
                  className="mt-2 inline-flex items-center gap-1 self-start px-1 text-sm font-bold text-[#6c6690] hover:text-[#4b18a8] hover:underline"
                >
                  Ver presentación del programa <ArrowRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          );
        })}
        </div>
      </section>
    </div>
  );
}
