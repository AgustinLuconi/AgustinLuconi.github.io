import { useState } from "react";
import { AGUSTIN, UI } from "../data";
import { useT } from "../context";
import { PageHeader, Reveal } from "../components/ui";

const Label = ({ children }) => <label className="mb-1.5 block font-mono text-[11px] text-green">{children}</label>;

export default function ContactPage() {
  const t = useT();
  // El formulario no envía nada por sí solo: arma el correo y lo abre en la app de correo de quien escribe.
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || "Hola desde el portfolio");
    const body = encodeURIComponent(`Hola Agustín,\n\n${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${AGUSTIN.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(AGUSTIN.email).then(() => setCopied(true), () => {});
  };

  const channels = [
    { k: "email", v: AGUSTIN.email, href: `mailto:${AGUSTIN.email}`, c: "text-green" },
    { k: "linkedin", v: "agustin-luconi", href: AGUSTIN.linkedinUrl, c: "text-blue" },
    { k: "github", v: "AgustinLuconi", href: AGUSTIN.githubUrl, c: "text-amber" },
    { k: "location", v: "Mendoza, AR", c: "text-pink" },
    { k: "timezone", v: "GMT-3", c: "text-purple" },
  ];

  return (
    <div className="animate-fade-up px-4 pt-10 pb-20 sm:px-6 md:pt-12 lg:px-12">
      <PageHeader file="contact.tsx">
        let_s_talk<span className="blink-caret text-green" />
      </PageHeader>
      <Reveal>
        <p className="mt-5 max-w-160 text-base text-muted sm:text-lg">
          {t({ es: "Dejame un mensaje o, si preferís, escribime directo.", en: "Drop me a message or, if you prefer, write me directly." })}
        </p>
      </Reveal>

      <div className="mt-10 grid gap-10 md:mt-12 lg:grid-cols-[1fr_380px] lg:gap-12">
        <Reveal className="min-w-0 border border-line bg-bg2">
          <div className="flex items-center gap-2 border-b border-line bg-bg3 px-5 py-3 font-mono text-xs text-muted">
            <span className="text-green">▊</span> compose_message.tsx
          </div>
          <form onSubmit={onSubmit} className="p-5 sm:p-7">
            <div className="mb-5">
              <Label>.{t(UI.name).toLowerCase()}</Label>
              <input value={form.name} onChange={set("name")} placeholder="Jane Doe" autoComplete="name" required />
            </div>
            <div className="mb-5">
              <Label>.email</Label>
              <input type="email" value={form.email} onChange={set("email")} placeholder="jane@company.com" autoComplete="email" required />
            </div>
            <div className="mb-5">
              <Label>.{t(UI.subject).toLowerCase()}</Label>
              <input value={form.subject} onChange={set("subject")} placeholder={t({ es: "Oportunidad laboral", en: "Job opportunity" })} />
            </div>
            <div className="mb-6">
              <Label>.{t(UI.message).toLowerCase()}</Label>
              <textarea value={form.message} onChange={set("message")} maxLength={2000} placeholder={t({ es: "Contame sobre el proyecto o rol...", en: "Tell me about the project or role..." })} required />
            </div>
            <div className="flex items-center gap-3">
              <button type="submit" className="btn-primary">
                <span>$</span> {t(UI.openMail)} <span>→</span>
              </button>
              <span className="font-mono text-[11px] text-muted">{form.message.length}/2000</span>
            </div>
            <p className="mt-4 mb-0 text-[13px] leading-normal text-muted">
              {t({ es: "El botón abre tu app de correo con el mensaje listo para enviar.", en: "The button opens your email app with the message ready to send." })}
            </p>
            {opened && (
              <div role="status" className="mt-4 border border-line2 bg-bg3 p-4 text-[13px] leading-normal">
                {t({
                  es: "Si no se abrió tu app de correo, escribime directo a ",
                  en: "If your email app didn't open, write to me directly at ",
                })}
                <a href={`mailto:${AGUSTIN.email}`} className="text-green">{AGUSTIN.email}</a>
                {" · "}
                <button type="button" onClick={copyEmail} className="border-0 bg-transparent p-0 font-mono text-[13px] text-green underline">
                  {copied ? t({ es: "copiado ✓", en: "copied ✓" }) : t({ es: "copiar", en: "copy" })}
                </button>
              </div>
            )}
          </form>
        </Reveal>

        <Reveal delay={80} className="min-w-0">
          <div className="mb-3.5 font-mono text-[13px] text-green">// direct_channels</div>
          <div className="border border-line bg-bg2">
            {channels.map((row) => {
              const cls = "grid grid-cols-[84px_1fr_auto] items-center gap-2 border-b border-line px-4 py-3.5 font-mono text-[13px] text-fg no-underline last:border-b-0 sm:px-4.5";
              const inner = (
                <>
                  <span className={row.c}>.{row.k}</span>
                  <span className="truncate text-muted">{row.v}</span>
                  {row.href && <span className="text-muted">↗</span>}
                </>
              );
              return row.href ? (
                <a key={row.k} href={row.href} className={cls} {...(row.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>
              ) : (
                <div key={row.k} className={cls}>{inner}</div>
              );
            })}
          </div>

          <div className="mt-6 border border-line bg-bg2 p-5">
            <div className="mb-2 font-mono text-[11px] tracking-[1px] text-green uppercase">● available</div>
            <p className="m-0 text-[13px] leading-normal text-muted">
              {t({ es: "Busco mi primer puesto como desarrollador junior.", en: "I'm looking for my first position as a junior developer." })}
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
