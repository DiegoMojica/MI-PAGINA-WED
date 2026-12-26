import { PORTAFOLIO, sistemas } from "./datos";

/* El cohete del logo, dibujado para poder moverlo */
export function Cohete() {
  return (
    <g>
      <g className="llama"><path d="M-14 42C-25 68-9 82 0 112 9 82 25 68 14 42Z" fill="url(#fuego)" /><path d="M-7 42C-12 58-4 66 0 84 4 66 12 58 7 42Z" fill="#ffe2a8" /></g>
      <path d="M-26-4C-52 8-60 36-54 62L-20 34ZM26-4C52 8 60 36 54 62L20 34Z" fill="#0b4fa8" />
      <path d="M-15 30h30l-3 13h-24z" fill="#1d2433" />
      <path d="M0-92C28-66 37-24 25 33H-25C-37-24-28-66 0-92Z" fill="url(#casco)" />
      <path d="M0-92C28-66 37-24 25 33H6C16-24 14-62 0-92Z" fill="#06306e" opacity=".28" />
      <circle cy="-30" r="13" fill="#fff" />
    </g>
  );
}

export function Tintas() {
  return (
    <defs>
      <linearGradient id="casco" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#4fb9f2" /><stop offset="1" stopColor="#0a55b0" /></linearGradient>
      <linearGradient id="fuego" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffb648" /><stop offset="1" stopColor="#f2622a" /></linearGradient>
      <linearGradient id="arco" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#062a63" /><stop offset=".6" stopColor="#0a55b0" /><stop offset="1" stopColor="#1478d4" /></linearGradient>
      <linearGradient id="velo" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#0a55b0" stopOpacity=".55" /><stop offset=".45" stopColor="#0a55b0" stopOpacity="0" /></linearGradient>
    </defs>
  );
}

/* Barras de izquierda a derecha: x y altura desde la que se ve la pantalla */
const barras = [["tienda", 90, 640], ["parqueadero", 385, 520], ["restaurante", 680, 350], ["hotel", 975, 290]];
const CURVA = "C430 655 840 490 1112 268";

/* La composición del logo, en grande: cada barra es un sistema que funciona */
export default function Ascenso() {
  return (
    <svg viewBox="0 0 1440 800" className="ascenso" role="group" aria-label="Cuatro sistemas hechos por Escalvia">
      <Tintas />
      <defs>
        {barras.map(([id, x], i) => <clipPath key={id} id={`b-${id}`}><path d={i === 3 ? `M${x} 0h275v772a28 28 0 0 1-28 28h-247z` : `M${x} 0h275v800h-275z`} /></clipPath>)}
        <clipPath id="traza"><rect className="traza" width="1440" height="800" /></clipPath>
      </defs>
      {barras.map(([id, x, y], i) => {
        const s = sistemas.find((v) => v.id === id);
        return (
          <a key={id} href={`${PORTAFOLIO}/demos/${id}/#demo`} target="_blank" rel="noreferrer" aria-label={`Usar ${s.nombre}`} clipPath={`url(#b-${id})`}>
            <g className="barra" style={{ "--i": i }}>
              <rect x={x} y={y} width="275" height={800 - y} fill="#0a55b0" />
              <image className="barra-img" href={`/images/sistemas/${id}-cel.webp`} x={x} y={y} width="275" height={Math.max(800 - y, 353)} preserveAspectRatio="xMinYMin slice" />
              <rect x={x} y={y} width="275" height={800 - y} fill="url(#velo)" />
            </g>
          </a>
        );
      })}
      <g pointerEvents="none">
        <path d={`M0 0H1440V392H1262L1112 268C840 490 430 655 0 700Z`} fill="#fff" />
        <g clipPath="url(#traza)">
          <path d={`M0 706${CURVA}L1158 314C880 545 450 698 0 706ZM1052 262 1264 150V384Z`} fill="url(#arco)" stroke="#fff" strokeWidth="26" strokeLinejoin="round" paintOrder="stroke" />
        </g>
        <g className="vuelo"><g transform="translate(1332 82) rotate(42) scale(.92)"><Cohete /></g></g>
      </g>
    </svg>
  );
}
