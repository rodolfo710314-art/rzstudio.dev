import { TRENZA_LOLA } from "@/content/sitio";

const ALTO = 108;
const PASO = 36;
const AMPLITUD = 36;

/**
 * Dos hilos dibujados con el historial real de Lola: un paso por cambio.
 * Arriba queda quien guardó el cambio; se juntan cuando lo firmaron los dos.
 */
export function Trenza({ pasos, className }: { pasos: number; className?: string }) {
  const serie = [...TRENZA_LOLA.slice(0, pasos)];
  const ancho = pasos * PASO;
  const y = serie.map((s) => (s === "H" ? -AMPLITUD : s === "A" ? AMPLITUD : 0));
  y.unshift(y[0]);
  y.push(y[y.length - 1]);
  const x = (i: number) => (i - 0.5) * PASO;
  const medio = ALTO / 2;

  const hilo = (signo: 1 | -1) =>
    y.slice(1).reduce((d, v, i) => {
      const c = x(i) + PASO / 2;
      return `${d}C${c} ${medio + signo * y[i]} ${c} ${medio + signo * v} ${x(i + 1)} ${medio + signo * v}`;
    }, `M${x(0)} ${medio + signo * y[0]}`);

  // Punto de la curva entre los pasos i e i+1, con t de 0 a 1.
  const punto = (i: number, signo: 1 | -1, t: number) => {
    const px = x(i) + PASO * (1.5 * t * (1 - t) + t ** 3);
    const suave = t * t * (3 - 2 * t);
    return `${px.toFixed(2)} ${(medio + signo * (y[i] + (y[i + 1] - y[i]) * suave)).toFixed(2)}`;
  };
  const trozo = (i: number, signo: 1 | -1, desde: number) =>
    "M" + [0, 0.25, 0.5, 0.75, 1].map((k) => punto(i, signo, desde + (1 - 2 * desde) * k)).join("L");

  // En cada cruce, el hilo que pasa por encima se alterna, como en una trenza.
  const cruces = y.flatMap((v, i) => (i + 1 < y.length && v !== y[i + 1] ? [i] : []));

  return (
    <svg className={className} viewBox={`0 0 ${ancho} ${ALTO}`} role="img" aria-label={`Los primeros ${pasos} cambios de Lola la Bola. Un hilo es la persona y otro la IA; se cruzan cada vez que el trabajo cambia de manos.`}>
      <g fill="none">
        <path d={hilo(1)} className="hilo-persona" />
        <path d={hilo(-1)} className="hilo-ia" />
        {cruces.map((i, n) => {
          const signo = n % 2 ? -1 : 1;
          return (
            <g key={i}>
              <path d={trozo(i, signo, 0.32)} className="hilo-borde" />
              <path d={trozo(i, signo, 0.28)} className={signo === 1 ? "hilo-persona" : "hilo-ia"} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
