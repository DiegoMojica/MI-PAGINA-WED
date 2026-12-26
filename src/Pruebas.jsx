import { useEffect, useState } from "react";
import { pruebas } from "./datos";

/* Repite la salida de las pruebas del repositorio, línea por línea */
export default function Pruebas() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const reloj = setInterval(() => setN((v) => (v + 1) % (pruebas.length + 10)), 550);
    return () => clearInterval(reloj);
  }, []);
  return (
    <div className="overflow-hidden rounded-lg bg-[#04122e] font-mono text-[13px] leading-[2.1] text-[#c9d8f2] sm:text-[15px]" role="img" aria-label="Salida de las pruebas automáticas: 25 pasan y 0 fallan">
      <div className="border-b border-white/15 px-5 py-2 text-white/70">npm test</div>
      <div className="p-5" aria-hidden="true">
        {pruebas.map((p, i) => <p key={p} className={`flex gap-3 transition-opacity duration-300 ${i < n ? "opacity-100" : "opacity-15"}`}><span className="text-[#5fd39a]">✔</span><span className="min-w-0 truncate">{p}</span></p>)}
        <p className={`mt-4 border-t border-white/15 pt-3 font-medium text-white transition-opacity duration-300 ${n > pruebas.length ? "opacity-100" : "opacity-15"}`}>25 pasan, 0 fallan</p>
      </div>
    </div>
  );
}
