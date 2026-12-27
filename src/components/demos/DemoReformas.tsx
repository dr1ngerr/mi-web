"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

const jobs = [
  { id: "bano", name: "Baño", min: 3, max: 12, start: 5, low: 900, high: 1300, weeks: "2 a 3 semanas" },
  { id: "cocina", name: "Cocina", min: 5, max: 25, start: 10, low: 850, high: 1250, weeks: "3 a 4 semanas" },
  { id: "piso", name: "Piso completo", min: 40, max: 150, start: 80, low: 480, high: 750, weeks: "10 a 14 semanas" },
];
const services = [
  ["Cocinas", "Distribución, muebles, encimera e instalaciones."],
  ["Baños", "Plato de ducha, alicatado y fontanería nueva."],
  ["Pisos completos", "Un solo equipo, de la demolición a las llaves."],
  ["Locales", "Licencias, obra y apertura en la fecha acordada."],
];

const euros = (value: number) => new Intl.NumberFormat("es-ES", { useGrouping: "always" }).format(Math.round(value / 100) * 100);

function KitchenBefore() {
  return (
    <svg viewBox="0 0 1200 620" preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 h-full w-full">
      <rect width="1200" height="620" fill="#b9ac93" />
      <g fill="#c9bea6" stroke="#9d8f74" strokeWidth="3">
        {Array.from({ length: 80 }, (_, i) => <rect key={i} x={(i % 20) * 60} y={210 + Math.floor(i / 20) * 45} width="60" height="45" />)}
      </g>
      <path d="M0 520H1200V620H0Z" fill="#7a6750" />
      <path d="M0 520H1200M0 556H1200M120 520 60 620M360 520 330 620M600 520V620M840 520 870 620M1080 520 1140 620" stroke="#5f4e3b" strokeWidth="3" />
      <g fill="#8a5a35" stroke="#5e3a20" strokeWidth="5">
        <rect x="40" y="40" width="170" height="160" /><rect x="210" y="40" width="170" height="160" />
        <rect x="820" y="40" width="170" height="160" transform="rotate(1.5 905 120)" /><rect x="990" y="40" width="170" height="160" />
        <rect x="40" y="390" width="190" height="140" /><rect x="230" y="390" width="190" height="140" /><rect x="640" y="390" width="190" height="140" /><rect x="830" y="390" width="330" height="140" />
      </g>
      <g fill="#d8c08a"><circle cx="194" cy="122" r="6" /><circle cx="228" cy="122" r="6" /><circle cx="972" cy="122" r="6" /><circle cx="1008" cy="122" r="6" /><circle cx="212" cy="430" r="6" /><circle cx="248" cy="430" r="6" /><circle cx="812" cy="430" r="6" /><circle cx="850" cy="430" r="6" /></g>
      <rect x="30" y="370" width="1140" height="24" fill="#6b5f50" />
      <rect x="430" y="392" width="200" height="138" fill="#e2dccd" stroke="#8d846f" strokeWidth="4" /><rect x="454" y="436" width="152" height="70" fill="#403a31" />
      <g fill="#57503f"><circle cx="464" cy="414" r="8" /><circle cx="498" cy="414" r="8" /><circle cx="532" cy="414" r="8" /><circle cx="566" cy="414" r="8" /></g>
      <path d="M440 150h180l24 56H416Z" fill="#d6cdb9" stroke="#8d846f" strokeWidth="4" /><rect x="486" y="0" width="88" height="150" fill="#cabfa8" />
      <path d="M600 6V44" stroke="#4d463a" strokeWidth="4" /><rect x="690" y="70" width="104" height="116" fill="#d5d9cf" stroke="#7d735f" strokeWidth="8" /><path d="M742 70V186" stroke="#7d735f" strokeWidth="6" />
      <path d="M1010 372v-40h26v-20h-46" fill="none" stroke="#7c7568" strokeWidth="9" />
    </svg>
  );
}

function KitchenAfter() {
  return (
    <svg viewBox="0 0 1200 620" preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 h-full w-full">
      <rect width="1200" height="620" fill="#f0ede6" />
      <rect x="640" y="40" width="380" height="250" fill="#cfe3ea" /><path d="M640 240c80-60 150-20 210-50s110-20 170-50V290H640Z" fill="#8fae8a" /><path d="M640 40H1020V290H640ZM830 40V290" fill="none" stroke="#1a1a1a" strokeWidth="8" />
      <rect y="520" width="1200" height="100" fill="#c79f6b" /><path d="M0 552H1200M0 586H1200M200 520V552M640 520V552M980 520V552M90 552V586M480 552V586M820 552V586M300 586V620M700 586V620M1060 586V620" stroke="#ab8553" strokeWidth="2.5" />
      <rect x="40" y="0" width="230" height="530" fill="#24413a" /><path d="M155 0V530M40 250H270" stroke="#1a302b" strokeWidth="4" /><path d="M143 190V236M167 190V236M143 264V310M167 264V310" stroke="#f5c400" strokeWidth="5" strokeLinecap="round" />
      <rect x="270" y="372" width="930" height="150" fill="#24413a" /><path d="M448 372V522M626 372V522M804 372V522M982 372V522M270 420H626M804 420H1200" stroke="#1a302b" strokeWidth="4" />
      <path d="M330 396h58M508 396h58M864 396h58M1062 396h58M686 396h58" stroke="#f5c400" strokeWidth="5" strokeLinecap="round" />
      <rect x="270" y="352" width="930" height="22" fill="#fff" /><rect x="270" y="300" width="930" height="52" fill="#e4dfd4" />
      <rect x="300" y="150" width="300" height="14" fill="#c79f6b" /><g><rect x="320" y="108" width="26" height="42" rx="4" fill="#d8704a" /><rect x="354" y="96" width="20" height="54" rx="4" fill="#fff" /><circle cx="414" cy="132" r="18" fill="#f5c400" /><path d="M520 150v-26h34v26ZM537 124c-20-14-18-34-8-46 6 16 10 24 8 46Zm0 0c14-10 24-10 32-24-18-2-30 4-32 24Z" fill="#5d8a5c" /></g>
      <path d="M900 0V96M1040 0V96" stroke="#1a1a1a" strokeWidth="4" /><path d="M862 134a38 38 0 0 1 76 0ZM1002 134a38 38 0 0 1 76 0Z" fill="#f5c400" />
      <path d="M842 352v-66a22 22 0 0 1 44 0v14" fill="none" stroke="#1a1a1a" strokeWidth="8" strokeLinecap="round" />
      <rect x="640" y="346" width="150" height="7" rx="3" fill="#1a1a1a" />
    </svg>
  );
}

export function DemoReformas() {
  const [split, setSplit] = useState(48);
  const [job, setJob] = useState(jobs[1]);
  const [size, setSize] = useState(jobs[1].start);

  return (
    <div className="bg-[#f1efea] font-['Bricolage_Grotesque',sans-serif] text-[#161616]">
      <header className="bg-[#f5c400]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <p className="flex items-center gap-2.5 text-lg font-extrabold"><span aria-hidden className="grid size-7 grid-cols-2 gap-0.5"><i className="bg-[#161616]" /><i className="bg-[#161616]" /><i className="bg-[#161616]" /><i className="border-2 border-[#161616]" /></span>Cuadrante</p>
          <nav aria-label="Reformas" className="hidden gap-8 text-sm font-bold md:flex">
            <a href="#servicios-demo" className="hover:underline">Qué hacemos</a>
            <a href="#calcular" className="hover:underline">Calcular precio</a>
            <a href="#visita" className="hover:underline">Contacto</a>
          </nav>
          <a href="#calcular" className="bg-[#161616] px-5 py-3 text-sm font-bold text-white hover:bg-black">Calcular precio</a>
        </div>
      </header>

      <section className="bg-[#f5c400]">
        <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:pt-12">
          <h1 className="max-w-5xl text-[clamp(3rem,9.5vw,7.5rem)] leading-[0.86] font-extrabold tracking-[-0.045em]">Reformas con fecha de fin</h1>
          <p className="mt-6 max-w-lg text-lg leading-snug font-medium">Precio y calendario firmados antes de levantar un azulejo. Si nos retrasamos, lo descontamos.</p>
        </div>
        <div className="relative mt-10">
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-[#f1efea]" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <div className="relative h-[clamp(19rem,46vw,36rem)] overflow-hidden bg-[#161616]">
              <KitchenAfter />
              <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}><KitchenBefore /></div>
              <span className="absolute top-4 left-4 bg-[#161616] px-3 py-1.5 text-sm font-bold text-white">Antes</span>
              <span className="absolute top-4 right-4 bg-[#f5c400] px-3 py-1.5 text-sm font-bold">Después</span>
              <div aria-hidden className="absolute inset-y-0 w-1 -translate-x-1/2 bg-white" style={{ left: `${split}%` }}>
                <span className="absolute top-1/2 left-1/2 grid size-14 -translate-1/2 place-items-center rounded-full bg-white shadow-xl"><MoveHorizontal /></span>
              </div>
              <input type="range" min={2} max={98} value={split} onChange={(event) => setSplit(Number(event.target.value))}
                aria-label="Comparar la cocina antes y después de la reforma"
                className="peer absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
              <span aria-hidden className="pointer-events-none absolute inset-0 border-4 border-transparent peer-focus-visible:border-[#f5c400]" />
            </div>
          </div>
        </div>
      </section>

      <section id="servicios-demo" className="scroll-mt-12 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="text-5xl leading-[0.9] font-extrabold tracking-[-0.04em] sm:text-6xl">Qué hacemos</h2>
          <ul className="grid border-t-4 border-[#161616] sm:grid-cols-2">
            {services.map(([name, text]) => (
              <li key={name} className="border-b border-[#161616]/25 py-6 sm:pr-8">
                <h3 className="text-2xl font-extrabold tracking-tight">{name}</h3>
                <p className="mt-1.5 max-w-xs text-[#161616]/80">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="calcular" className="scroll-mt-12 bg-[#161616] py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-5xl leading-[0.9] font-extrabold tracking-[-0.04em] sm:text-6xl">Hazte una idea del precio</h2>
            <div className="mt-10 grid grid-cols-3 gap-2">
              {jobs.map((item) => (
                <button key={item.id} type="button" aria-pressed={item.id === job.id} onClick={() => { setJob(item); setSize(item.start); }}
                  className={`min-h-14 px-2 text-sm font-bold sm:text-base ${item.id === job.id ? "bg-[#f5c400] text-[#161616]" : "bg-white/10 hover:bg-white/20"}`}>
                  {item.name}
                </button>
              ))}
            </div>
            <label htmlFor="metros" className="mt-8 flex items-baseline justify-between font-bold">Superficie<span className="text-3xl tabular-nums">{size} m²</span></label>
            <input id="metros" type="range" min={job.min} max={job.max} value={size} onChange={(event) => setSize(Number(event.target.value))} className="mt-4 h-11 w-full accent-[#f5c400]" />
          </div>
          <div className="flex flex-col justify-between border-l-4 border-[#f5c400] pl-6 sm:pl-10">
            <div aria-live="polite">
              <p className="font-bold text-white/75">Entre</p>
              <p className="text-[clamp(2.5rem,6vw,4.75rem)] leading-none font-extrabold tracking-[-0.04em] tabular-nums">{euros(job.low * size)} €</p>
              <p className="mt-3 font-bold text-white/75">y</p>
              <p className="text-[clamp(2.5rem,6vw,4.75rem)] leading-none font-extrabold tracking-[-0.04em] tabular-nums">{euros(job.high * size)} €</p>
              <p className="mt-6 text-lg">Plazo habitual: {job.weeks}</p>
            </div>
            <p className="mt-8 text-sm text-white/70">Cifras de ejemplo. En tu web, la calculadora usaría tus propias tarifas y el cliente te enviaría el resultado.</p>
          </div>
        </div>
      </section>

      <footer id="visita" className="bg-[#f5c400] py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 font-medium sm:grid-cols-3 sm:px-8">
          <p className="text-3xl font-extrabold tracking-tight">Cuadrante</p>
          <p>Polígono El Cuadrante, nave 12<br />De lunes a viernes, de 8:00 a 18:00</p>
          <p>Visita y medición sin coste<br />Empresa ficticia creada como ejemplo</p>
        </div>
      </footer>
    </div>
  );
}
