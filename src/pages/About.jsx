import { AGUSTIN } from "../data";
import { useT } from "../context";
import { PageHeader, Reveal } from "../components/ui";

const BIO = [
  { es: "Soy desarrollador fullstack con base en Mendoza. Trabajo cómodo en cualquier parte del stack — diseño la arquitectura, modelo la base, escribo el backend, construyo el frontend y diseño las interfaces. No me escondo de ninguna capa.", en: "I'm a fullstack developer based in Mendoza. Comfortable anywhere in the stack — I design the architecture, model the database, write the backend, build the frontend and design the interfaces. I don't hide from any layer." },
  { es: "Disfruto de los proyectos donde puedo ver el producto entero. Me atraen los sistemas con lógica real detrás — inventarios, operaciones, finanzas — donde cada decisión técnica impacta en el negocio, no solo en el código.", en: "I enjoy projects where I can see the whole product. I'm drawn to systems with real logic behind them — inventory, ops, finance — where every technical decision impacts the business, not just the code." },
  { es: "Estoy empezando. No tengo años de experiencia formal — tengo proyectos terminados, ganas reales, y nada de los malos hábitos que se pegan en ambientes tóxicos. Busco un equipo donde pueda crecer rápido y aportar desde el día uno.", en: "I'm starting out. I don't have years of formal experience — I have finished projects, real drive, and none of the bad habits that stick in toxic environments. I'm looking for a team where I can grow fast and contribute from day one." },
];

const K = ({ children }) => <span className="text-blue">{children}</span>;
const S = ({ children }) => <span className="text-green">{children}</span>;

export default function AboutPage() {
  const t = useT();
  return (
    <div className="animate-fade-up px-4 pt-10 pb-20 sm:px-6 md:pt-12 lg:px-12">
      <PageHeader file="about.tsx">whoami</PageHeader>

      <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-[320px_1fr] lg:gap-14">
        <Reveal>
          <div className="mx-auto max-w-80 border border-line2 bg-bg2 p-5 lg:mx-0">
            <div className="mb-5 flex aspect-square items-center justify-center border border-line bg-linear-to-br from-bg3 to-bg4 font-mono text-6xl font-extrabold tracking-[-0.06em] text-green">
              AL
            </div>
            <div className="font-mono text-xs leading-loose text-muted">
              <div><K>name</K>: <S>"{AGUSTIN.name}"</S></div>
              <div><K>from</K>: <S>"{AGUSTIN.location}"</S></div>
              <div><K>languages</K>: [<S>"es"</S>, <S>"en"</S>]</div>
              <div><K>exp</K>: <span className="text-amber">"self-taught"</span></div>
              <div><K>status</K>: <S>"seeking_role"</S></div>
              <div><K>modes</K>: [<S>"remote"</S>, <S>"on-site"</S>]</div>
            </div>
          </div>
        </Reveal>

        <div className="min-w-0">
          <Reveal>
            <h2 className="m-0 mb-7 font-mono text-3xl leading-[1.1] font-bold tracking-[-0.04em] sm:text-4xl lg:text-[42px]">
              {t({ es: "Del schema al pixel.", en: "From schema to pixel." })}<br />
              <span className="text-green">{t({ es: "Sin intermediarios.", en: "No middlemen." })}</span>
            </h2>
          </Reveal>
          {BIO.map((p, i) => (
            <Reveal key={i} delay={i * 80}>
              <p className={`mb-4.5 text-base leading-relaxed sm:text-[17px] ${i === 0 ? "text-fg" : "text-muted"}`}>{t(p)}</p>
            </Reveal>
          ))}

          <Reveal className="mt-10">
            <div className="mb-3.5 font-mono text-[13px] text-green">// currently</div>
            <div className="border border-line bg-bg2 p-5 font-mono text-[13px] leading-[1.9] sm:text-sm">
              <div>📍 {t({ es: "Basado en", en: "Based in" })} <S>Mendoza, AR</S></div>
              <div>🎯 {t({ es: "Buscando", en: "Looking for" })} <S>{t({ es: "primer rol fullstack", en: "first fullstack role" })}</S></div>
              <div>💻 {t({ es: "Construyendo", en: "Building" })} <S>{t({ es: "proyectos personales", en: "personal projects" })}</S></div>
              <div>📚 {t({ es: "Aprendiendo", en: "Learning" })} <S>Rust, system design</S></div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
