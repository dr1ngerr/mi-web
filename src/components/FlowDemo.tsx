"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Globe, LayoutDashboard, Mail, Play, Workflow, X } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

const translations = {
  es: {
    open: "Ver demo completa", title: "De una consulta a un trabajo organizado",
    intro: "Un ejemplo de cómo pueden trabajar juntas tus herramientas.",
    stages: [
      ["Página web", "Una persona solicita información", "El cliente envía una consulta desde la página de tu negocio."],
      ["Automatización", "La solicitud se procesa", "Se registra la consulta y se prepara una confirmación para el cliente."],
      ["Software de gestión", "Tu equipo tiene la información", "La solicitud aparece en un panel para revisarla y hacer seguimiento."],
    ],
    request: "Nueva solicitud", confirmation: "Confirmación preparada", dashboard: "Pendiente de revisión",
    next: "Siguiente paso", previous: "Paso anterior", close: "Cerrar", example: "Demostración con datos de ejemplo",
  },
  en: {
    open: "View full demo", title: "From an enquiry to an organised workflow",
    intro: "An example of how your tools can work together.",
    stages: [
      ["Website", "A customer gets in touch", "The customer sends an enquiry from your business website."],
      ["Automation", "The request is processed", "The enquiry is recorded and a confirmation is prepared."],
      ["Business software", "Your team has the details", "The enquiry appears in a dashboard for review and follow-up."],
    ],
    request: "New enquiry", confirmation: "Confirmation prepared", dashboard: "Awaiting review",
    next: "Next step", previous: "Previous step", close: "Close", example: "Demonstration with example data",
  },
  ro: {
    open: "Vezi demonstrația", title: "De la o cerere la o activitate organizată",
    intro: "Un exemplu despre cum pot lucra împreună instrumentele tale.",
    stages: [
      ["Site web", "Un client cere informații", "Clientul trimite o cerere de pe site-ul afacerii tale."],
      ["Automatizare", "Cererea este procesată", "Cererea este înregistrată și se pregătește o confirmare."],
      ["Software de gestiune", "Echipa are informațiile", "Cererea apare într-un panou pentru verificare și urmărire."],
    ],
    request: "Cerere nouă", confirmation: "Confirmare pregătită", dashboard: "În așteptarea verificării",
    next: "Pasul următor", previous: "Pasul anterior", close: "Închide", example: "Demonstrație cu date fictive",
  },
};

const icons = [Globe, Workflow, LayoutDashboard];

export function FlowDemo() {
  const { locale } = useLanguage();
  const t = translations[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const [stage, setStage] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen]);

  function open() {
    setStage(0);
    setDirection("forward");
    dialog.current?.showModal();
    setIsOpen(true);
  }

  function navigate(next: number) {
    if (next < 0 || next >= icons.length) return;
    setDirection(next > stage ? "forward" : "backward");
    setStage(next);
  }

  const Icon = icons[stage];

  return (
    <>
      <button type="button" onClick={open} aria-haspopup="dialog"
        className="mx-auto mt-6 flex min-h-11 items-center gap-2 rounded-full border border-wine/30 bg-card px-5 text-sm font-semibold text-wine transition-colors hover:bg-wine-soft">
        <Play size={15} aria-hidden />{t.open}
      </button>
      <dialog ref={dialog} aria-labelledby="flow-demo-title"
        onClose={() => setIsOpen(false)}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        className="flow-dialog m-auto w-[min(94vw,60rem)] max-w-none overflow-hidden rounded-[1.75rem] bg-card p-0 text-ink shadow-2xl backdrop:bg-ink/70 backdrop:backdrop-blur-md">
        <div className="flow-content p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-wine uppercase">{t.example}</p>
              <h2 id="flow-demo-title" className="mt-2 font-display text-2xl font-medium sm:text-3xl">{t.title}</h2>
              <p className="mt-2 text-sm text-ink-soft">{t.intro}</p>
            </div>
            <button type="button" autoFocus aria-label={t.close} onClick={() => dialog.current?.close()}
              className="shrink-0 rounded-full bg-paper p-2 text-ink hover:bg-paper-deep"><X size={20} /></button>
          </div>
          <ol className="flow-steps mt-7 grid grid-cols-3 gap-2" aria-label={t.title}>
            {t.stages.map(([label], index) => {
              const StageIcon = icons[index];
              return <li key={label} aria-current={index === stage ? "step" : undefined}
                className={`flex min-h-16 flex-col items-center justify-center gap-1 rounded-xl px-1 text-center text-xs font-semibold transition-colors duration-500 sm:flex-row sm:gap-2 ${index === stage ? "bg-wine text-white" : index < stage ? "bg-wine-soft text-wine" : "bg-paper text-ink-soft"}`}>
                {index < stage ? <Check size={17} aria-hidden /> : <StageIcon size={17} aria-hidden />}{label}
              </li>;
            })}
          </ol>
          <div className="flow-stage mt-4 overflow-hidden rounded-2xl border border-line bg-[#eee8df] p-4 sm:p-8">
            <div key={stage} className={`flow-transition flow-transition--${direction}`} aria-live="polite">
              <div className="grid items-center gap-6 md:grid-cols-[.8fr_1.2fr]">
                <div>
                  <span className="grid size-11 place-items-center rounded-2xl bg-wine text-white"><Icon size={20} aria-hidden /></span>
                  <p className="mt-4 text-xs font-semibold tracking-wider text-wine uppercase">{t.stages[stage][0]}</p>
                  <h3 className="mt-2 font-display text-2xl font-medium leading-tight sm:text-3xl">{t.stages[stage][1]}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink-soft">{t.stages[stage][2]}</p>
                </div>
                <div className="demo-scene overflow-hidden rounded-2xl border border-white/80 bg-card shadow-[0_20px_50px_-25px_#59433b]">
                  <div className="flex items-center gap-1.5 border-b border-line bg-white px-4 py-3"><span className="size-2 rounded-full bg-[#dd9f97]" /><span className="size-2 rounded-full bg-[#e6c898]" /><span className="size-2 rounded-full bg-[#a7bba2]" /><span className="ml-3 text-[10px] text-ink-mute">{t.stages[stage][0]}</span></div>
                  {stage === 0 && <div className="p-5">
                    <div className="h-2 w-14 rounded bg-wine/30" /><div className="mt-4 h-5 w-3/4 rounded bg-ink/85" /><div className="mt-2 h-2 w-1/2 rounded bg-ink/15" />
                    <div className="mt-5 space-y-2"><div className="rounded-lg border border-line px-3 py-2 text-xs text-ink-soft">María García</div><div className="rounded-lg border border-line px-3 py-2 text-xs text-ink-soft">maria@ejemplo.com</div><div className="rounded-lg border border-line px-3 py-3 text-xs text-ink-soft">{t.request}</div></div>
                    <div className="demo-send mt-3 rounded-lg bg-wine px-3 py-2 text-center text-xs font-semibold text-white">{t.request} <ArrowRight className="ml-1 inline" size={13} /></div>
                  </div>}
                  {stage === 1 && <div className="space-y-3 p-5">
                    <div className="demo-node flex items-center gap-3 rounded-xl border border-line p-3"><Globe size={18} className="text-wine" /><span className="text-xs font-semibold">{t.request}</span><Check className="ml-auto text-[#4c795c]" size={17} /></div>
                    <div className="mx-auto h-5 w-px bg-wine/40" />
                    <div className="demo-node flex items-center gap-3 rounded-xl border border-line p-3"><Workflow size={18} className="text-wine" /><span className="text-xs font-semibold">{t.stages[1][1]}</span><Check className="ml-auto text-[#4c795c]" size={17} /></div>
                    <div className="mx-auto h-5 w-px bg-wine/40" />
                    <div className="demo-node flex items-center gap-3 rounded-xl border border-line p-3"><Mail size={18} className="text-wine" /><span className="text-xs font-semibold">{t.confirmation}</span><Check className="ml-auto text-[#4c795c]" size={17} /></div>
                  </div>}
                  {stage === 2 && <div className="flex min-h-64">
                    <div className="hidden w-20 shrink-0 bg-ink p-4 text-white/60 sm:block"><LayoutDashboard size={20} /><div className="mt-6 space-y-3"><div className="h-2 rounded bg-white/25" /><div className="h-2 rounded bg-white/15" /><div className="h-2 rounded bg-white/15" /></div></div>
                    <div className="flex-1 p-5"><div className="text-sm font-semibold">{t.stages[2][0]}</div><div className="mt-4 grid grid-cols-3 gap-2">{["12", "4", "8"].map(n => <div key={n} className="rounded-lg bg-paper p-3 font-display text-xl">{n}</div>)}</div><div className="demo-node mt-4 rounded-xl border border-wine/20 bg-wine-soft p-3"><div className="flex justify-between gap-2 text-xs font-semibold"><span>María García</span><span className="text-wine">{t.dashboard}</span></div><p className="mt-2 text-xs text-ink-soft">{t.request}</p></div><div className="mt-2 h-8 rounded-lg bg-paper" /></div>
                  </div>}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-4">
            <button type="button" onClick={() => navigate(stage - 1)} disabled={stage === 0} aria-label={t.previous}
              className="grid size-11 place-items-center rounded-full border border-line bg-card text-ink transition-colors hover:border-wine hover:text-wine disabled:opacity-30">
              <ArrowLeft size={19} aria-hidden />
            </button>
            <span className="text-xs font-semibold tracking-widest text-ink-soft" aria-hidden>{stage + 1} / {icons.length}</span>
            <button type="button" onClick={() => navigate(stage + 1)} disabled={stage === icons.length - 1} aria-label={t.next}
              className="grid size-11 place-items-center rounded-full bg-wine text-white transition-colors hover:bg-wine-dark disabled:opacity-30">
              <ArrowRight size={19} aria-hidden />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
