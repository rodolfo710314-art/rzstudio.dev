import Image, { type StaticImageData } from "next/image";
import { Formulario } from "@/components/sitio/Formulario";
import { Trenza } from "@/components/sitio/Trenza";
import {
  COMPROMISOS, CONTACTO, FECHA_CONTEOS, HISTORIA, NOTAS_PRECIO, PASOS, PRECIOS, PROYECTOS, REPARTO, pesos,
} from "@/content/sitio";
import { DESPLIEGUE } from "@/lib/despliegue";
import arquitectos from "@/imagenes/arquitectos.jpg";
import auditoria from "@/imagenes/auditoria.jpg";
import leeconmigo from "@/imagenes/leeconmigo.jpg";
import lola from "@/imagenes/lola.jpg";
import magipraxis from "@/imagenes/magipraxis.jpg";

const CAPTURAS: Partial<Record<string, { src: StaticImageData; alt: string }>> = {
  leeconmigo: { src: leeconmigo, alt: "Leo, el fantasma de LeeConmigo, sobre un párrafo seleccionado de Wikipedia" },
  lola: { src: lola, alt: "Lola la Bola en un teléfono: una esfera azul sobre el texto" },
  arquitectos: { src: arquitectos, alt: "Pantalla inicial de Arquitectos con la lista de agentes y el campo para describir la idea" },
  auditoria: { src: auditoria, alt: "Informe de la auditoría web con puntuaciones y mediciones" },
  magipraxis: { src: magipraxis, alt: "Pantalla de bienvenida de MagiPraxis" },
};

export default function Inicio() {
  return (
    <>
      <section className="portada">
        <h1>{HISTORIA.titulo}</h1>
        <div className="portada-texto">
          <p>{HISTORIA.resumen}</p>
          <div className="acciones">
            <a className="boton" href="#contacto">Pedir revisión gratis</a>
            <a className="enlace" href="#proyectos">Ver proyectos reales</a>
          </div>
        </div>
        <figure>
          <Trenza pasos={46} className="trenza trenza-ancha" />
          <Trenza pasos={16} className="trenza trenza-corta" />
          <figcaption>
            <span className="clave clave-persona">La persona</span>
            <span className="clave clave-ia">La IA</span>
            <span>
              Así empezó <a href="#lola">Lola la Bola</a>, cambio por cambio. Arriba va quien guardó cada uno.
            </span>
          </figcaption>
        </figure>
      </section>

      <section id="historia" className="historia">
        <h2>Una persona y varias IA que se conocen</h2>
        <div>
          {HISTORIA.quienes.map((p) => <p key={p}>{p}</p>)}
          <blockquote>{HISTORIA.cita}</blockquote>
        </div>
      </section>

      <section className="reparto" aria-label="Cómo se reparte el trabajo">
        {REPARTO.map((r) => (
          <div key={r.quien}>
            <h3>{r.quien}</h3>
            <ul>{r.hace.map((h) => <li key={h}>{h}</li>)}</ul>
          </div>
        ))}
      </section>

      <section id="compromisos" className="compromisos">
        <h2>A qué nos comprometemos</h2>
        <dl>
          {COMPROMISOS.map((c) => (
            <div key={c.titulo}>
              <dt>{c.titulo}</dt>
              <dd>{c.texto}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="proyectos" className="proyectos">
        <header>
          <h2>Proyectos reales, con su estado real</h2>
          <p>
            Son proyectos propios. Las imágenes son capturas de cada uno y los conteos salen del historial de su código, al {FECHA_CONTEOS}. La firma dice quién guardó cada cambio; no mide quién lo pensó.
          </p>
        </header>
        {PROYECTOS.map((p) => {
          const captura = CAPTURAS[p.id];
          return (
          <article key={p.id} id={p.id} className={`proyecto proyecto-${p.id}`}>
            {captura && (
              <div className="captura">
                <Image src={captura.src} alt={captura.alt} placeholder="blur" sizes="(max-width: 800px) 100vw, 720px" />
              </div>
            )}
            <div>
              <h3>{p.nombre}</h3>
              <p>{p.que}</p>
              <dl>
                <dt>Estado</dt>
                <dd>{p.estado}</dd>
                <dt>Falta</dt>
                <dd>{p.falta}</dd>
              </dl>
              {p.cambios && (
                <div className="cuenta">
                  <div className="cuenta-barra" aria-hidden="true">
                    <i style={{ flexGrow: p.cambios.total - p.cambios.conIA }} />
                    <b style={{ flexGrow: p.cambios.conIA }} />
                  </div>
                  <p>{p.cambios.conIA} de {p.cambios.total} cambios llevan la firma de la IA</p>
                </div>
              )}
              {p.enlace && <a className="enlace" href={p.enlace.url}>{p.enlace.texto}</a>}
            </div>
          </article>
          );
        })}
      </section>

      <section id="precios" className="precios">
        <h2>De tu sitio web a tu app, sin sorpresas</h2>
        <ol>
          {PASOS.map((p) => (
            <li key={p.titulo}>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
        <div className="precios-tabla">
          <table>
            <thead>
              <tr>
                <td />
                <th scope="col">Primer año</th>
                <th scope="col">Renovación anual</th>
              </tr>
            </thead>
            <tbody>
              {PRECIOS.map((p) => (
                <tr key={p.plan}>
                  <th scope="row">{p.plan}</th>
                  <td>{pesos(p.primero)}</td>
                  <td>{pesos(p.renovacion)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul>{NOTAS_PRECIO.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </section>

      <section id="contacto" className="contacto">
        <div>
          <h2>Mándanos el enlace de tu sitio</h2>
          <p>La revisión es gratis y no te obliga a nada. {DESPLIEGUE.hayFormulario ? "También puedes escribir directo:" : "Escríbenos por correo:"}</p>
          <a className="correo" href={`mailto:${CONTACTO.correo}`}>{CONTACTO.correo}</a>
        </div>
        {DESPLIEGUE.hayFormulario && <Formulario />}
      </section>
    </>
  );
}
