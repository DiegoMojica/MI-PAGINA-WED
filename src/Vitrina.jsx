import { useEffect, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { PORTAFOLIO, sistemas } from "./datos";

/* Sistemas reales en pantalla. Cambian solos; al elegir uno, el turno vuelve a empezar. */
export default function Vitrina() {
  const [activo, setActivo] = useState(0);
  const s = sistemas[activo];

  useEffect(() => {
    const turno = setTimeout(() => setActivo((a) => (a + 1) % sistemas.length), 7000);
    return () => clearTimeout(turno);
  }, [activo]);

  return (
    <div className="ancho">
      <div className="grid grid-cols-2 lg:grid-cols-4" role="group" aria-label="Sistemas de demostración">
        {sistemas.map((x, i) => (
          <button key={x.id} type="button" aria-pressed={i === activo} onClick={() => setActivo(i)} className={`turno ${i === activo ? "turno-activo" : ""}`}>
            <span className="block text-[15px] text-white/70">{x.sector}</span>
            <span className="block text-lg font-semibold sm:text-xl">{x.nombre}</span>
          </button>
        ))}
      </div>
      <div className="relative aspect-[39/50] sm:aspect-[16/10] overflow-hidden rounded-b-lg bg-white shadow-[0_40px_80px_-30px_#04122e]">
        {sistemas.map((x, i) => (
          <picture key={x.id}><source media="(max-width: 639px)" srcSet={`/images/sistemas/${x.id}-cel.webp`} /><img src={`/images/sistemas/${x.id}.webp`} alt={i === activo ? `Pantalla de ${x.nombre}` : ""} width="1440" height="900" loading={i ? "lazy" : "eager"} className={`pantalla ${i === activo ? "pantalla-activa" : ""}`} /></picture>
        ))}
      </div>
      <div key={s.id} className="aparece grid gap-x-16 gap-y-6 pt-9 text-tinta lg:grid-cols-[1.1fr_1fr_auto] lg:items-start">
        <p className="text-xl font-medium leading-snug sm:text-2xl">{s.frase}</p>
        <ul className="grid gap-2">
          {s.hace.map((h) => <li key={h} className="flex gap-3"><Check className="mt-0.5 shrink-0 text-azul" size={20} aria-hidden="true" />{h}</li>)}
        </ul>
        <a href={`${PORTAFOLIO}/demos/${s.id}/#demo`} target="_blank" rel="noreferrer" className="boton boton-azul">Usar {s.nombre} <ArrowUpRight size={20} aria-hidden="true" /></a>
      </div>
    </div>
  );
}
