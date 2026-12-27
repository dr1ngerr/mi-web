"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const treatments = [
  { name: "Primera consulta", time: "60 min", price: "45 €", text: "Valoración completa y plan de trabajo por escrito." },
  { name: "Fisioterapia deportiva", time: "45 min", price: "38 €", text: "Vuelta al entrenamiento con ejercicios progresivos." },
  { name: "Espalda y cuello", time: "45 min", price: "38 €", text: "Terapia manual y hábitos para el trabajo de oficina." },
  { name: "Suelo pélvico", time: "60 min", price: "48 €", text: "Sesiones individuales en sala privada." },
];
const week = [
  { day: "Lun", hours: ["9:00", "10:30", "17:00"] },
  { day: "Mar", hours: ["11:00", "16:00", "18:30", "19:15"] },
  { day: "Mié", hours: ["9:45", "12:00"] },
  { day: "Jue", hours: ["10:00", "13:00", "17:45", "19:00"] },
  { day: "Vie", hours: ["9:00", "12:30", "16:15"] },
];
const steps = [
  ["Te escuchamos", "Qué te pasa, desde cuándo y qué quieres volver a hacer."],
  ["Te valoramos", "Movilidad, fuerza y las pruebas que hagan falta."],
  ["Te vas con un plan", "Sesiones previstas, ejercicios y precio, por escrito."],
];

/** Secuencia de zancada: la misma figura en varias posiciones. */
function Stride() {
  const poses = [
    { x: 40, o: 0.16, d: "M46 74 40 128M40 128 58 166 50 206M40 128 22 166 4 196M45 84 64 104 82 92M45 84 26 106 32 128" },
    { x: 150, o: 0.38, d: "M48 72 42 126M42 126 70 152 66 200M42 126 30 170 4 186M47 82 70 96 86 76M47 82 22 98 18 124" },
    { x: 275, o: 1, d: "M52 70 44 124M44 124 84 140 90 188M44 124 26 164-10 172M51 80 78 92 96 68M51 80 22 90 8 114" },
  ];
  return (
    <svg viewBox="0 0 420 240" aria-hidden className="h-auto w-full max-w-lg fill-none stroke-[#12403a]" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 226H420" strokeWidth="2" opacity=".3" />
      {poses.map((pose) => (
        <g key={pose.x} transform={`translate(${pose.x} 6)`} opacity={pose.o}>
          <circle cx={pose.x === 275 ? 60 : 52} cy="44" r="15" fill={pose.x === 275 ? "#ff8a66" : "#12403a"} stroke="none" />
          <path d={pose.d} strokeWidth="13" />
        </g>
      ))}
    </svg>
  );
}

export function DemoFisio() {
  const [treatment, setTreatment] = useState(0);
  const [dayIndex, setDayIndex] = useState(1);
  const [hour, setHour] = useState("");
  const [done, setDone] = useState(false);
  const chosen = treatments[treatment];

  return (
    <div className="bg-[#f3f8f6] font-[Figtree,sans-serif] text-[#12403a]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
        <p className="text-xl font-extrabold tracking-tight">fisio aliso</p>
        <nav aria-label="Clínica" className="hidden gap-8 text-sm font-semibold md:flex">
          <a href="#tratamientos" className="hover:underline">Tratamientos</a>
          <a href="#primera-visita" className="hover:underline">Primera visita</a>
          <a href="#donde" className="hover:underline">Dónde estamos</a>
        </nav>
        <a href="#cita" className="rounded-xl bg-[#12403a] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0b2e29]">Pedir cita</a>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-6 pb-20 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pt-12 lg:pb-28">
        <div>
          <h1 className="text-[clamp(2.75rem,6.5vw,4.75rem)] leading-[0.98] font-extrabold tracking-[-0.03em]">Vuelve a moverte con confianza</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[#12403a]/80">
            Fisioterapia con tiempo para escucharte. Una sola persona por sesión, siempre con el mismo fisio.
          </p>
          <div className="mt-10"><Stride /></div>
        </div>

        <div id="cita" className="scroll-mt-20 rounded-3xl bg-white p-6 shadow-[0_30px_60px_-40px_rgb(18_64_58/0.5)] sm:p-8">
          {done ? (
            <div role="status" className="flex min-h-[27rem] flex-col items-start justify-center">
              <span className="grid size-14 place-items-center rounded-2xl bg-[#d4ebe3]"><Check strokeWidth={3} /></span>
              <h2 className="mt-6 text-3xl font-extrabold tracking-tight">{week[dayIndex].day}, {hour}</h2>
              <p className="mt-2 text-lg">{chosen.name}, {chosen.time}</p>
              <p className="mt-6 text-sm leading-relaxed text-[#12403a]/80">Es un ejemplo: en tu web, la cita entraría en tu agenda y el paciente recibiría la confirmación.</p>
              <button type="button" onClick={() => { setDone(false); setHour(""); }} className="mt-6 min-h-11 text-sm font-bold underline underline-offset-4">Elegir otra hora</button>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-extrabold tracking-tight">Pide tu cita</h2>
              <label htmlFor="tratamiento" className="mt-6 block text-sm font-bold">Tratamiento</label>
              <select id="tratamiento" value={treatment} onChange={(event) => setTreatment(Number(event.target.value))}
                className="mt-2 min-h-12 w-full rounded-xl border border-[#12403a]/25 bg-white px-3 text-base">
                {treatments.map((item, index) => <option key={item.name} value={index}>{item.name} ({item.price})</option>)}
              </select>
              <p className="mt-5 text-sm font-bold">Día</p>
              <div className="mt-2 grid grid-cols-5 gap-2">
                {week.map((item, index) => (
                  <button key={item.day} type="button" aria-pressed={index === dayIndex} onClick={() => { setDayIndex(index); setHour(""); }}
                    className={`min-h-12 rounded-xl text-sm font-bold ${index === dayIndex ? "bg-[#12403a] text-white" : "bg-[#e6f1ed] hover:bg-[#d4ebe3]"}`}>
                    {item.day}
                  </button>
                ))}
              </div>
              <p className="mt-5 text-sm font-bold">Horas libres</p>
              <div className="mt-2 grid min-h-[6.5rem] grid-cols-3 content-start gap-2">
                {week[dayIndex].hours.map((item) => (
                  <button key={item} type="button" aria-pressed={item === hour} onClick={() => setHour(item)}
                    className={`min-h-12 rounded-xl border text-base font-semibold tabular-nums ${item === hour ? "border-[#ff8a66] bg-[#ff8a66] text-[#2b0f06]" : "border-[#12403a]/25 hover:border-[#12403a]"}`}>
                    {item}
                  </button>
                ))}
              </div>
              <button type="button" disabled={!hour} onClick={() => setDone(true)}
                className="mt-5 min-h-13 w-full rounded-xl bg-[#12403a] text-base font-bold text-white hover:bg-[#0b2e29] disabled:bg-[#12403a]/15 disabled:text-[#12403a]/70">
                {hour ? `Confirmar ${week[dayIndex].day} a las ${hour}` : "Elige una hora"}
              </button>
            </>
          )}
        </div>
      </section>

      <section id="tratamientos" className="scroll-mt-12 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">Tratamientos y precios</h2>
          <ul className="mt-10 divide-y divide-[#12403a]/15 border-y border-[#12403a]/15">
            {treatments.map((item) => (
              <li key={item.name} className="grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[1fr_1.4fr_auto] sm:items-baseline">
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="text-[#12403a]/80">{item.text}</p>
                <p className="mt-1 font-bold tabular-nums sm:mt-0">{item.price}<span className="ml-2 font-medium text-[#12403a]/70">{item.time}</span></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="primera-visita" className="scroll-mt-12 bg-[#d4ebe3] py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">Tu primera visita</h2>
          <ol className="space-y-8">
            {steps.map(([title, text], index) => (
              <li key={title} className="grid grid-cols-[3rem_1fr]">
                <span className="text-2xl font-extrabold text-[#b8401b]">{index + 1}</span>
                <div><h3 className="text-xl font-bold">{title}</h3><p className="mt-1 leading-relaxed">{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <footer id="donde" className="bg-[#12403a] py-16 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 text-sm leading-relaxed sm:grid-cols-3 sm:px-8">
          <p className="text-2xl font-extrabold tracking-tight">fisio aliso</p>
          <p className="text-white/85">Calle del Aliso, 4, bajo<br />Entrada accesible</p>
          <p className="text-white/85">De lunes a viernes, de 9:00 a 20:00<br />Clínica ficticia creada como ejemplo</p>
        </div>
      </footer>
    </div>
  );
}
