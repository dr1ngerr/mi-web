import { Globe, PanelsTopLeft, Workflow } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { FlowDemo } from "./FlowDemo";

const copy = {
  es: [
    ["Página web", "Un cliente pide presupuesto"],
    ["Automatización", "Las tareas se hacen automáticamente"],
    ["Software de gestión", "Tu equipo ve la solicitud en su panel"],
  ],
  en: [
    ["Website", "A customer requests a quote"],
    ["Automation", "Routine tasks happen automatically"],
    ["Business software", "Your team sees the request in its dashboard"],
  ],
  ro: [
    ["Site web", "Un client cere o ofertă"],
    ["Automatizare", "Sarcinile se desfășoară automat"],
    ["Software de gestiune", "Echipa vede cererea în panoul de lucru"],
  ],
};

const icons = [Globe, Workflow, PanelsTopLeft];
const positions = ["self-start", "self-end", "self-start"];

export function HeroFlow() {
  const { locale } = useLanguage();
  return (
    <div className="mx-auto w-full max-w-[470px]">
      <div className="relative isolate">
      <div aria-hidden className="absolute -inset-6 -z-10 bg-[radial-gradient(#8c1d2f30_1px,transparent_1px)] bg-size-[16px_16px] [mask-image:radial-gradient(ellipse,black_30%,transparent_73%)]" />
      <svg aria-hidden viewBox="0 0 460 400" preserveAspectRatio="none"
        className="absolute inset-0 -z-10 h-full w-full fill-none stroke-wine">
        <path opacity=".5" strokeWidth="1.6" strokeDasharray="4 5" strokeLinecap="round"
          d="M296 54H401Q420 54 420 73V171M145 200H60Q40 200 40 220V321" />
        <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          d="M414 123l6 6 6-6M34 269l6 6 6-6" />
      </svg>
      <ol className="flex flex-col gap-6 sm:gap-7">
        {copy[locale].map(([label, title], index) => {
          const Icon = icons[index];
          const accent = index === 1;
          return (
            <li key={index} className={`relative flex min-h-24 w-[82%] items-center gap-3 rounded-[1.4rem] border px-3 py-4 shadow-[0_16px_36px_-23px_rgb(61_30_21/0.4)] sm:w-[78%] sm:gap-4 sm:px-5 ${positions[index]} ${
              accent ? "border-wine bg-wine text-white" : "border-line bg-card text-ink"
            }`}>
              <span className={`grid size-10 shrink-0 place-items-center rounded-2xl sm:size-12 ${accent ? "bg-white/15" : "bg-wine-soft text-wine"}`}>
                <Icon size={22} strokeWidth={1.6} aria-hidden />
              </span>
              <div>
                <p className={`mb-1 text-[0.65rem] font-semibold tracking-wider uppercase ${accent ? "text-white/85" : "text-wine"}`}>
                  {label}
                </p>
                <p className="font-display text-base leading-tight font-medium text-pretty sm:text-xl">{title}</p>
              </div>
            </li>
          );
        })}
      </ol>
      </div>
      <FlowDemo />
    </div>
  );
}
