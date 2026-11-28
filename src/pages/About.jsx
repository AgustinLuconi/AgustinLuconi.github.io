import { AGUSTIN } from "../data";
import { useT } from "../context";
import { PageHeader, Reveal } from "../components/ui";

const BIO = [
  { es: "Soy estudiante de 3er año de la Tecnicatura Superior en Desarrollo de Software y vivo en La Consulta, Mendoza. Desarrollo aplicaciones web y mobile con React, Node.js y Flutter, e integro WhatsApp e inteligencia artificial.", en: "I'm a 3rd-year student of the Higher Technical Degree in Software Development, based in La Consulta, Mendoza. I build web and mobile apps with React, Node.js and Flutter, and integrate WhatsApp and artificial intelligence." },
  { es: "De junio a noviembre de 2025 hice una pasantía en el área de modernización de la Municipalidad de San Carlos. Modelé procesos administrativos en Sayges y automaticé tareas con formularios y flujos en Bonisoft, documentando todo junto al equipo técnico.", en: "From June to November 2025 I did an internship in the modernization area of the San Carlos Municipality. I modeled administrative processes in Sayges and automated tasks with forms and workflows in Bonisoft, documenting everything together with the technical team." },
  { es: "Busco mi primer puesto como desarrollador junior: un equipo donde pueda aprender, aportar y seguir construyendo productos reales, como los que ves en mis proyectos.", en: "I'm looking for my first position as a junior developer: a team where I can learn, contribute and keep building real products, like the ones in my projects." },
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
              <div><K>languages</K>: [<S>"es (native)"</S>, <S>"en (advanced)"</S>]</div>
              <div><K>studying</K>: <span className="text-amber">"software_dev_3rd_year"</span></div>
              <div><K>status</K>: <S>"seeking_first_role"</S></div>
            </div>
          </div>
        </Reveal>

        <div className="min-w-0">
          <Reveal>
            <h2 className="m-0 mb-7 font-mono text-3xl leading-[1.1] font-bold tracking-[-0.04em] sm:text-4xl lg:text-[42px]">
              {t({ es: "Estudiante de día.", en: "Student by day." })}<br />
              <span className="text-green">{t({ es: "Desarrollador siempre.", en: "Developer always." })}</span>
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
              <div>🎯 {t({ es: "Buscando", en: "Looking for" })} <S>{t({ es: "primer puesto como desarrollador junior", en: "first junior developer position" })}</S></div>
              <div>💻 {t({ es: "Construyendo", en: "Building" })} <S>{t({ es: "proyectos personales", en: "personal projects" })}</S></div>
              <div>📚 {t({ es: "Estudiando", en: "Studying" })} <S>{t({ es: "Tecnicatura en Desarrollo de Software", en: "Software Development degree" })}</S></div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
