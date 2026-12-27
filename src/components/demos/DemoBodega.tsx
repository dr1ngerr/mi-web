"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const visits = [
  { id: "clasica", name: "Visita clásica", time: "1 h 15 min", price: 15, text: "Viñedo, sala de barricas y dos vinos en la mesa larga." },
  { id: "almuerzo", name: "Almuerzo entre viñas", time: "2 h 30 min", price: 38, text: "Paseo hasta el guardaviñas y almuerzo riojano con tres vinos." },
  { id: "atardecer", name: "Cata al atardecer", time: "1 h 45 min", price: 29, text: "Cuatro vinos en la terraza, cuando el sol cae detrás de la sierra." },
];
const days = ["Jueves", "Viernes", "Sábado", "Domingo"];

const wines = [
  { name: "Ladera", kind: "Tinto joven", note: "Fruta roja, directo, para diario.", price: "8,50 €", glass: "#3d4a2a", label: "#f1e7d3", ink: "#8f3b22" },
  { name: "Guardaviñas", kind: "Crianza", note: "Doce meses de barrica. El de la casa.", price: "14 €", glass: "#2a2f1b", label: "#b5532d", ink: "#f6ecda" },
  { name: "Sierra Alta", kind: "Blanco de altura", note: "Viura vieja, tenso y muy fresco.", price: "17 €", glass: "#a9a25a", label: "#fbf6ea", ink: "#343c22" },
];

/** Paisaje del viñedo: las hileras convergen en un punto de fuga. */
function Landscape() {
  const vanish = { x: 930, y: 498 };
  const rows = Array.from({ length: 27 }, (_, i) => -1500 + i * 190);
  return (
    <svg viewBox="0 0 1440 860" preserveAspectRatio="xMidYMax slice" aria-hidden className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4ecdd" />
          <stop offset=".62" stopColor="#f3d3a4" />
          <stop offset="1" stopColor="#e79f68" />
        </linearGradient>
        <linearGradient id="campo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9854d" />
          <stop offset="1" stopColor="#8a4b27" />
        </linearGradient>
        <linearGradient id="hilera" x1="0" y1="498" x2="0" y2="860" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7c7a3f" />
          <stop offset="1" stopColor="#343c22" />
        </linearGradient>
        <clipPath id="suelo"><path d="M0 540C300 488 560 520 860 500S1280 505 1440 478V860H0Z" /></clipPath>
      </defs>
      <rect width="1440" height="860" fill="url(#cielo)" />
      <circle cx="1080" cy="352" r="74" fill="#fff4dc" />
      <path d="M0 470 130 410 260 442 420 372 560 428 700 392 860 436 1010 380 1180 420 1310 366 1440 400V620H0Z" fill="#d19a78" />
      <path d="M0 512 220 456 430 496 640 450 900 490 1150 446 1440 486V640H0Z" fill="#a8714f" />
      <g clipPath="url(#suelo)">
        <rect y="460" width="1440" height="400" fill="url(#campo)" />
        {rows.map((x) => (
          <path key={x} fill="url(#hilera)" d={`M${vanish.x - 0.8} ${vanish.y}L${x} 900H${x + 92}L${vanish.x + 0.8} ${vanish.y}Z`} />
        ))}
      </g>
      {/* Guardaviñas de piedra */}
      <g transform="translate(1150 432)">
        <path d="M0 62V26C0 6 18-10 38-10S76 6 76 26V62Z" fill="#6d4a35" />
        <path d="M0 62V26C0 6 18-10 38-10 30 4 28 30 30 62Z" fill="#8c6247" />
        <path d="M44 62V38a9 9 0 0 1 18 0V62Z" fill="#2c1d14" />
      </g>
    </svg>
  );
}

function Bottle({ glass, label, ink, name }: { glass: string; label: string; ink: string; name: string }) {
  return (
    <svg viewBox="0 0 120 380" aria-hidden className="mx-auto h-72 w-auto drop-shadow-[0_24px_20px_rgb(52_60_34/0.25)]">
      <path d="M46 6h28v92c0 22 32 26 32 64v196c0 10-6 16-16 16H30c-10 0-16-6-16-16V162c0-38 32-42 32-64Z" fill={glass} />
      <path d="M46 6h28v58H46z" fill={ink} />
      <path d="M24 168c0-28 26-36 30-60v262H34c-6 0-10-4-10-10Z" fill="#fff" opacity=".13" />
      <rect x="14" y="196" width="92" height="116" fill={label} />
      <path d="M24 268c16-14 26 4 40-8s22-4 32-10" fill="none" stroke={ink} strokeWidth="2" />
      <circle cx="84" cy="222" r="8" fill={ink} />
      <text x="60" y="294" textAnchor="middle" fontFamily="Fraunces, serif" fontSize={name.length > 9 ? 12 : 16} fill={ink}>{name}</text>
    </svg>
  );
}

export function DemoBodega() {
  const [visit, setVisit] = useState(visits[1]);
  const [day, setDay] = useState("Sábado");
  const [people, setPeople] = useState(2);
  const [sent, setSent] = useState(false);
  const change = (fn: () => void) => { fn(); setSent(false); };

  return (
    <div className="bg-[#f4ecdd] text-[#221d14]">
      <section className="relative isolate flex min-h-[calc(100svh-3rem)] flex-col overflow-hidden">
        <div className="absolute inset-0 -z-10"><Landscape /></div>
        <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
          <p className="font-display text-xl font-medium sm:text-2xl">Altocierzo</p>
          <nav aria-label="Bodega" className="hidden gap-8 text-sm font-medium md:flex">
            <a href="#visitas" className="hover:underline">Visitas</a>
            <a href="#vinos" className="hover:underline">Vinos</a>
            <a href="#llegar" className="hover:underline">Cómo llegar</a>
          </nav>
          <a href="#visitas" className="rounded-full bg-[#343c22] px-5 py-2.5 text-sm font-semibold text-[#f4ecdd] hover:bg-[#221d14]">Reservar</a>
        </header>
        <div className="mx-auto w-full max-w-7xl px-5 pt-[clamp(1.5rem,3.5svh,3rem)] sm:px-8">
          <h1 className="max-w-5xl font-display text-[clamp(2.75rem,6.4vw,5.5rem)] leading-[0.95] font-normal tracking-tight">
            Vino de sierra, servido entre las viñas
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg">
            Bodega familiar con once hectáreas en la falda de la sierra. Ven a pasear el viñedo y quédate a la mesa.
          </p>
        </div>
      </section>

      <section id="visitas" className="scroll-mt-12 bg-[#343c22] py-20 text-[#f4ecdd] sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div>
            <h2 className="font-display text-4xl leading-none font-normal sm:text-6xl">Elige tu visita</h2>
            <div className="mt-10 divide-y divide-[#f4ecdd]/20 border-y border-[#f4ecdd]/20">
              {visits.map((item) => {
                const active = item.id === visit.id;
                return (
                  <button key={item.id} type="button" aria-pressed={active} onClick={() => change(() => setVisit(item))}
                    className="grid w-full grid-cols-[1.5rem_1fr_auto] items-start gap-4 py-6 text-left">
                    <span className={`mt-1.5 grid size-5 place-items-center rounded-full border ${active ? "border-[#e79f68]" : "border-[#f4ecdd]/50"}`}>
                      {active && <span className="size-2.5 rounded-full bg-[#e79f68]" />}
                    </span>
                    <span>
                      <span className="block font-display text-2xl">{item.name}</span>
                      <span className="mt-1 block max-w-md text-sm leading-relaxed text-[#f4ecdd]/75">{item.text}</span>
                    </span>
                    <span className="text-right">
                      <span className="block font-display text-2xl">{item.price} €</span>
                      <span className="text-xs text-[#f4ecdd]/70">{item.time}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="self-end bg-[#f4ecdd] p-6 text-[#221d14] sm:p-8">
            <p className="text-sm font-semibold">Día</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {days.map((item) => (
                <button key={item} type="button" aria-pressed={day === item} onClick={() => change(() => setDay(item))}
                  className={`min-h-11 border text-sm font-medium ${day === item ? "border-[#343c22] bg-[#343c22] text-[#f4ecdd]" : "border-[#221d14]/25 hover:border-[#221d14]"}`}>
                  {item}
                </button>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between">
              <p className="text-sm font-semibold">Personas</p>
              <div className="flex items-center gap-3">
                <button type="button" aria-label="Quitar una persona" disabled={people <= 1} onClick={() => change(() => setPeople(people - 1))} className="grid size-11 place-items-center rounded-full border border-[#221d14]/25 disabled:opacity-35"><Minus size={16} /></button>
                <span aria-live="polite" className="w-7 text-center font-display text-2xl">{people}</span>
                <button type="button" aria-label="Añadir una persona" disabled={people >= 12} onClick={() => change(() => setPeople(people + 1))} className="grid size-11 place-items-center rounded-full border border-[#221d14]/25 disabled:opacity-35"><Plus size={16} /></button>
              </div>
            </div>
            <div className="mt-6 flex items-end justify-between border-t border-[#221d14]/20 pt-5">
              <p className="text-sm">{visit.name}<br />{day}, {people} {people === 1 ? "persona" : "personas"}</p>
              <p className="font-display text-4xl">{visit.price * people} €</p>
            </div>
            <button type="button" onClick={() => setSent(true)} className="mt-6 min-h-13 w-full bg-[#a8451f] text-base font-semibold text-white hover:bg-[#8f3b22]">
              Reservar visita
            </button>
            <p role="status" className="mt-3 min-h-10 text-sm leading-snug">
              {sent ? "Es un ejemplo: en tu web, la reserva te llegaría aquí por email o WhatsApp." : "Se paga en la bodega. Puedes cancelar hasta el día antes."}
            </p>
          </div>
        </div>
      </section>

      <section id="vinos" className="scroll-mt-12 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="max-w-xl font-display text-4xl leading-none font-normal sm:text-6xl">Tres vinos y ninguno de relleno</h2>
          <ul className="mt-14 grid gap-14 sm:grid-cols-3 sm:gap-8">
            {wines.map((wine) => (
              <li key={wine.name}>
                <Bottle {...wine} />
                <div className="mt-8 border-t border-[#221d14]/25 pt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl">{wine.name}</h3>
                    <p className="font-medium">{wine.price}</p>
                  </div>
                  <p className="mt-1 text-sm text-[#221d14]/75">{wine.kind}. {wine.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer id="llegar" className="bg-[#221d14] py-16 text-[#f4ecdd]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:grid-cols-3 sm:px-8">
          <p className="font-display text-3xl">Altocierzo</p>
          <p className="text-sm leading-relaxed text-[#f4ecdd]/80">Camino del Guardaviñas, s/n<br />La Rioja<br />Aparcamiento junto a la bodega</p>
          <p className="text-sm leading-relaxed text-[#f4ecdd]/80">De jueves a domingo<br />Visitas a las 11:00, 13:00 y 18:30<br />Bodega ficticia creada como ejemplo</p>
        </div>
      </footer>
    </div>
  );
}
