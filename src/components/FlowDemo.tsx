"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, Database, Globe, LayoutDashboard, LoaderCircle, Mail, Pause, Play, RotateCcw, Workflow, X } from "lucide-react";
import { demo as translations } from "@/content/demo";
import { cn } from "@/lib/utils";
import { useLanguage } from "./LanguageProvider";

const icons = [Globe, Workflow, LayoutDashboard];

/**
 * Guion de cada fase: cuándo ocurre cada momento (ms) y cuánto dura en total.
 * `beat` es el número de momentos que ya han pasado; el dibujo depende solo de él
 * y las transiciones de CSS hacen el resto.
 */
const script = [
  { beats: [500, 1350, 2200, 3050, 3850, 4250], length: 5500 }, // nombre, email, mensaje, cursor, clic, enviada
  { beats: [1000, 1400, 2700, 2800, 3300, 3700], length: 5800 }, // línea, procesando, hecho, ramas, registrada, confirmación
  { beats: [950, 1350], length: 4600 }, // llega al panel, estado
];
const LAST = script.length - 1;

type Playhead = { stage: number; beat: number };

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

export function FlowDemo() {
  const { locale } = useLanguage();
  const t = translations[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [{ stage, beat }, setPlayhead] = useState<Playhead>({ stage: 0, beat: 0 });
  /** El reloj avanza. */
  const [running, setRunning] = useState(false);
  /** Al acabar una fase pasa sola a la siguiente; si la persona navega, se queda en la que elige. */
  const [auto, setAuto] = useState(true);
  const elapsed = useRef(0);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);

  const drawBars = useCallback((current: number) => {
    bars.current.forEach((bar, index) => {
      const part = index < current ? 1 : index > current ? 0 : Math.min(1, elapsed.current / script[current].length);
      if (bar) bar.style.transform = `scaleX(${part})`;
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen]);

  // Un único reloj para toda la demo: pausar es dejar de avanzarlo
  useEffect(() => {
    if (!isOpen || !running) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed.current += Math.min(now - last, 100);
      last = now;
      const { beats, length } = script[stage];
      drawBars(stage);

      if (elapsed.current >= length) {
        if (auto && stage < LAST) {
          elapsed.current = 0;
          setPlayhead({ stage: stage + 1, beat: 0 });
        } else {
          setRunning(false);
        }
        return;
      }
      const next = beats.filter((time) => time <= elapsed.current).length;
      setPlayhead((current) => (current.beat === next ? current : { stage, beat: next }));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [auto, drawBars, isOpen, running, stage]);

  function show(next: number, keepGoing: boolean) {
    if (next < 0 || next > LAST) return;
    // Con «reducir movimiento» cada fase se muestra ya terminada y nada avanza solo
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    elapsed.current = still ? script[next].length : 0;
    setPlayhead({ stage: next, beat: still ? script[next].beats.length : 0 });
    setAuto(keepGoing);
    setRunning(!still);
    drawBars(next);
  }

  function open() {
    dialog.current?.showModal();
    setIsOpen(true);
    show(0, true);
  }

  const stageDone = !running && beat >= script[stage].beats.length;
  const finished = stageDone && stage === LAST;

  function togglePlay() {
    if (running) setRunning(false);
    else if (finished) show(0, true);
    else if (stageDone) show(stage + 1, true);
    else {
      setAuto(true);
      setRunning(true);
    }
  }

  const PlayIcon = running ? Pause : finished ? RotateCcw : Play;
  const playLabel = running ? t.pause : finished ? t.replay : t.play;
  const stateOf = (index: number) => (index === stage ? "active" : index < stage ? "past" : "future");
  /** ¿Ha llegado ya este momento? Una fase pasada se queda terminada mientras se desvanece. */
  const at = (phase: number, moment: number) => stage > phase || (stage === phase && beat >= moment);

  return (
    <>
      <button type="button" onClick={open} aria-haspopup="dialog"
        className="mx-auto mt-6 flex min-h-11 items-center gap-2 rounded-full border border-wine/30 bg-card px-5 text-sm font-semibold text-wine transition-colors hover:bg-wine-soft">
        <Play size={15} aria-hidden />{t.open}
      </button>
      <dialog ref={dialog} aria-labelledby="flow-demo-title"
        onClose={() => { setIsOpen(false); setRunning(false); }}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        className="flow-dialog m-auto w-[min(94vw,60rem)] max-w-none overflow-hidden rounded-[1.75rem] bg-card p-0 text-ink shadow-2xl backdrop:bg-ink/70 backdrop:backdrop-blur-md">
        <div className="flow-content p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="flow-demo-title" className="font-display text-2xl font-medium sm:text-3xl">{t.title}</h2>
              <p className="mt-2 text-sm text-ink-soft">{t.example}</p>
            </div>
            <button type="button" autoFocus aria-label={t.close} onClick={() => dialog.current?.close()}
              className="grid size-10 shrink-0 place-items-center rounded-full bg-paper text-ink transition-colors hover:bg-paper-deep"><X size={20} aria-hidden /></button>
          </div>

          <ol className="flow-steps mt-6 grid grid-cols-3 gap-2 sm:gap-3" aria-label={t.title}>
            {t.stages.map(([label], index) => {
              const StageIcon = icons[index];
              const current = index === stage;
              const past = index < stage;
              return (
                <li key={label} className="flex flex-col">
                  <button type="button" onClick={() => show(index, false)} aria-current={current ? "step" : undefined}
                    className="group flex w-full flex-1 flex-col items-center gap-2 pb-1 text-center sm:flex-row sm:text-left">
                    <span className={cn("grid size-9 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] duration-500",
                      current ? "scale-110 bg-wine text-white" : past ? "bg-wine-soft text-wine" : "bg-paper text-ink-mute group-hover:text-ink")}>
                      {past ? <Tick size={17} /> : <StageIcon size={17} aria-hidden />}
                    </span>
                    <span className={cn("text-xs leading-tight font-semibold transition-colors duration-500 sm:text-sm", current ? "text-ink" : "text-ink-mute group-hover:text-ink")}>{label}</span>
                  </button>
                  <span aria-hidden className="mt-2 block h-1 overflow-hidden rounded-full bg-paper-deep">
                    <span ref={(node) => { bars.current[index] = node; }} className="block h-full origin-left [transform:scaleX(0)] rounded-full bg-wine" />
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="flow-stage mt-4 overflow-hidden rounded-2xl bg-paper-deep p-4 sm:p-8">
            <div className="grid items-center gap-5 md:grid-cols-[.8fr_1.2fr] md:gap-8">
              <div className="grid" aria-live="polite">
                {t.stages.map(([label, title, text], index) => (
                  <div key={label} className="flow-text" data-state={stateOf(index)} aria-hidden={index !== stage}>
                    <h3 style={delay(0)} className="font-display text-xl leading-tight font-medium sm:text-3xl">{title}</h3>
                    <p style={delay(1)} className="mt-2 text-sm leading-6 text-ink-soft sm:mt-3">{text}</p>
                  </div>
                ))}
              </div>

              {/* Una sola ventana: cambia lo de dentro y la solicitud viaja de fase en fase */}
              <div aria-hidden className="overflow-hidden rounded-2xl bg-card shadow-[0_24px_50px_-28px_#59433b]">
                <div className="flex h-9 items-center gap-1.5 border-b border-line bg-white px-4">
                  <span className="size-2 rounded-full bg-[#dd9f97]" /><span className="size-2 rounded-full bg-[#e6c898]" /><span className="size-2 rounded-full bg-[#a7bba2]" />
                  <span className="ml-3 grid text-[11px] text-ink-mute">
                    {t.stages.map(([label], index) => (
                      <span key={label} className={cn("col-start-1 row-start-1 transition-opacity duration-500", index === stage ? "opacity-100" : "opacity-0")}>{label}</span>
                    ))}
                  </span>
                </div>

                <div className="flow-canvas relative h-[290px] overflow-hidden">
                  {/* 1. El formulario se rellena y se envía */}
                  <div className="flow-scene" data-state={stateOf(0)}>
                    <div className={cn("absolute inset-0 px-[8%] pt-5 transition-[opacity,filter] duration-500", at(0, 6) && "opacity-25 blur-[2px]")}>
                      <div className="h-3 w-3/5 rounded-full bg-ink/80" />
                      <div className="mt-2 h-2 w-2/5 rounded-full bg-ink/15" />
                      <div className="mt-5 space-y-2">
                        {["María García", "maria@ejemplo.com", t.message].map((value, index) => (
                          <div key={index} className={cn("flex h-9 items-center rounded-lg border px-3 text-xs text-ink transition-[border-color,box-shadow] duration-300",
                            stage === 0 && beat === index + 1 ? "border-wine shadow-[0_0_0_3px_rgb(140_29_47/0.12)]" : "border-line")}>
                            <span className="flow-type whitespace-nowrap" data-on={at(0, index + 1)}>{value}</span>
                          </div>
                        ))}
                      </div>
                      <div className={cn("mt-3 flex h-10 items-center justify-center gap-1.5 rounded-lg text-xs font-semibold text-white transition-colors duration-300",
                        at(0, 5) ? "flow-press bg-wine-dark" : "bg-wine")}>
                        {at(0, 5) ? <>{t.sent}<Tick size={14} /></> : <>{t.send}<ArrowRight size={14} /></>}
                      </div>
                    </div>
                    <svg viewBox="0 0 24 24" className="flow-cursor absolute top-0 left-0 z-10 size-6 drop-shadow-md"
                      style={{ transform: at(0, 4) ? "translate(56cqw, 222px)" : "translate(84cqw, 262px)", opacity: at(0, 4) && !at(0, 6) ? 1 : 0 }}>
                      <path d="M5 3l14 8.2-6.3 1.5L9.4 18.5z" fill="#17140f" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
                    </svg>
                  </div>

                  {/* 2. La automatización la procesa y reparte el trabajo */}
                  <div className="flow-scene" data-state={stateOf(1)}>
                    <Line on={at(1, 1)} className="top-[68px] left-1/2 h-[28px] w-0.5 -translate-x-1/2" />
                    <Node on={stage >= 1} active={at(1, 2) && !at(1, 3)} className="top-[96px] left-[14%] w-[72%]"
                      icon={<Workflow size={17} />} label={t.stages[1][1]} status={at(1, 3) ? "done" : at(1, 2) ? "busy" : "idle"} />
                    <span className="absolute left-[25%] w-1/4 rounded-tl-2xl border-t-2 border-l-2 border-line" style={{ top: 162, height: 26 }} />
                    <span className="absolute right-[25%] w-1/4 rounded-tr-2xl border-t-2 border-r-2 border-line" style={{ top: 162, height: 26 }} />
                    <Line on={at(1, 4)} className="top-[148px] left-1/2 h-[15px] w-0.5 -translate-x-1/2" />
                    <span data-on={at(1, 4)} className="flow-line flow-line--left absolute left-[25%] w-1/4 rounded-tl-2xl border-t-2 border-l-2 border-wine" style={{ top: 162, height: 26, transitionDelay: "120ms" }} />
                    <span data-on={at(1, 4)} className="flow-line flow-line--right absolute right-[25%] w-1/4 rounded-tr-2xl border-t-2 border-r-2 border-wine" style={{ top: 162, height: 26, transitionDelay: "120ms" }} />
                    <Node stacked on={stage >= 1} i={1} className="top-[188px] left-[4%] w-[44%]" icon={<Database size={17} />} label={t.saved} status={at(1, 5) ? "done" : "idle"} />
                    <Node stacked on={stage >= 1} i={2} className="top-[188px] right-[4%] w-[44%]" icon={<Mail size={17} />} label={t.confirmation} status={at(1, 6) ? "done" : "idle"} />
                  </div>

                  {/* 3. Aparece en el panel del equipo */}
                  <div className="flow-scene" data-state={stateOf(2)}>
                    <div className="absolute inset-y-0 left-0 hidden w-[15%] flex-col items-center gap-4 bg-ink pt-5 text-white/85 sm:flex">
                      <LayoutDashboard size={18} />
                      {[0.4, 0.25, 0.25].map((opacity, index) => <span key={index} className="h-1.5 w-7 rounded-full bg-white" style={{ opacity }} />)}
                    </div>
                    <div className="absolute inset-y-0 right-[4%] left-[4%] pt-4 sm:left-[19%]">
                      <p className="text-sm font-semibold">{t.stages[2][0]}</p>
                      <div className="mt-2.5 grid grid-cols-3 gap-2">
                        {[["12", "13"], ["4", "5"], ["8", "8"]].map(([before, after], index) => (
                          <div key={index} data-on={stage === 2} style={delay(index + 4)} className="flow-item rounded-lg bg-paper px-3 py-2">
                            <span className={cn("flow-roll font-display text-xl font-medium transition-colors duration-700", at(2, 1) && before !== after && "text-wine")} data-on={at(2, 1) && before !== after}>
                              <span>{before}</span><span>{after}</span>
                            </span>
                            <span className="mt-0.5 block h-1.5 w-3/5 rounded-full bg-ink/10" />
                          </div>
                        ))}
                      </div>
                    </div>
                    {[0, 1].map((index) => (
                      <div key={index} data-on={stage === 2} className="absolute right-[4%] left-[4%] transition-transform duration-700 ease-out sm:left-[19%]"
                        style={{ top: 172 + index * 54, transform: at(2, 1) ? "none" : "translateY(-30px)" }}>
                        <div data-on={stage === 2} style={delay(index + 7)} className="flow-item flex h-12 items-center gap-3 rounded-xl border border-line bg-card px-3">
                          <span className="size-7 rounded-full bg-paper-deep" />
                          <span className="space-y-1.5"><span className="block h-2 w-24 rounded-full bg-ink/15" /><span className="block h-1.5 w-14 rounded-full bg-ink/10" /></span>
                          <span className="ml-auto h-4 w-14 rounded-full bg-paper-deep" />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* La solicitud */}
                  <div className="flow-ticket" data-stage={stage} data-on={stage > 0 || at(0, 6)}>
                    <div key={stage} className={cn("rounded-xl", stage > 0 && "flow-lift")}>
                      <div className={cn("flex h-[54px] items-center gap-3 rounded-xl border bg-white px-3 transition-[border-color,background-color] duration-500",
                        at(2, 1) ? "flow-land border-wine/40 bg-wine-soft" : "border-wine/30 shadow-[0_14px_28px_-18px_rgb(61_30_21/0.5)]")}>
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-wine text-[11px] font-semibold text-white">MG</span>
                        <span className="min-w-0 leading-tight">
                          <span className="block truncate text-xs font-semibold">María García</span>
                          <span className="mt-0.5 block truncate text-[11px] text-ink-soft">{t.request}</span>
                        </span>
                        <span data-on={at(2, 2)} className={cn("flow-item ml-auto max-w-24 shrink-0 rounded-lg bg-wine px-2 py-1 text-center text-[11px] leading-tight font-semibold text-white sm:max-w-none sm:rounded-full sm:px-2.5", stage !== 2 && "hidden")}>{t.dashboard}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-4">
            <button type="button" onClick={() => show(stage - 1, false)} disabled={stage === 0} aria-label={t.previous}
              className="grid size-11 place-items-center rounded-full border border-line bg-card text-ink transition-colors hover:border-wine hover:text-wine disabled:opacity-30">
              <ArrowLeft size={19} aria-hidden />
            </button>
            <button type="button" onClick={togglePlay}
              className="inline-flex min-h-11 min-w-36 items-center justify-center gap-2 rounded-full bg-wine px-5 text-sm font-semibold text-white transition-colors hover:bg-wine-dark">
              <PlayIcon size={16} aria-hidden />{playLabel}
            </button>
            <button type="button" onClick={() => show(stage + 1, false)} disabled={stage === LAST} aria-label={t.next}
              className="grid size-11 place-items-center rounded-full border border-line bg-card text-ink transition-colors hover:border-wine hover:text-wine disabled:opacity-30">
              <ArrowRight size={19} aria-hidden />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

/** Marca que se dibuja al completarse un paso. */
function Tick({ size }: { size: number }) {
  return <Check size={size} className="flow-check" aria-hidden />;
}

function Line({ on, className }: { on: boolean; className: string }) {
  return (
    <>
      <span className={cn("absolute bg-line", className)} />
      <span data-on={on} className={cn("flow-line absolute bg-wine", className)} />
    </>
  );
}

function Node({ on, active = false, stacked = false, i = 0, className, icon, label, status }: {
  on: boolean;
  active?: boolean;
  stacked?: boolean;
  i?: number;
  className: string;
  icon: ReactNode;
  label: string;
  status: "idle" | "busy" | "done";
}) {
  return (
    <div data-on={on} style={delay(i + 5)}
      className={cn("flow-item absolute flex rounded-xl border bg-card px-3 text-xs font-semibold",
        stacked ? "h-[82px] flex-col justify-center gap-2" : "h-[52px] items-center gap-3",
        status === "idle" ? "border-line text-ink-mute" : "border-wine/40 text-ink",
        active && "shadow-[0_0_0_4px_rgb(140_29_47/0.1)]", className)}>
      <span className={cn("flex items-center justify-between transition-colors duration-500", status === "idle" ? "text-ink-mute" : "text-wine")}>
        {icon}
        {stacked && <Status status={status} />}
      </span>
      <span className="leading-tight">{label}</span>
      {!stacked && <span className="ml-auto"><Status status={status} /></span>}
    </div>
  );
}

function Status({ status }: { status: "idle" | "busy" | "done" }) {
  if (status === "busy") return <LoaderCircle size={17} className="flow-spin text-wine" />;
  if (status === "done") return <span className="grid size-5 place-items-center rounded-full bg-[#4c795c] text-white"><Tick size={12} /></span>;
  return <span className="block size-5 rounded-full border-2 border-line" />;
}
