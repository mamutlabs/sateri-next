/**
 * SATERI no ofrece servicio 24 horas (horario confirmado por el dueño el
 * 14 dic 2026: lunes a viernes 8am–6pm, sábados 9am–2pm, sin emergencias
 * fuera de horario).
 *
 * Las páginas por sector de plomero y electricista vienen de Firestore
 * (proyecto de HACPEN, sin permiso de escritura desde este repositorio) y
 * dicen "Plomero a Domicilio 24 Horas". Esta función quita esa frase al
 * mostrar la página. No cambia la URL ni el dato guardado en Firestore.
 *
 * Solo toca la frase "a domicilio 24 horas" (y la repetición "a domicilio"
 * que a veces le sigue). No toca otros usos de "24 horas" que sí son
 * ciertos, como "entrega en 24 horas" de lavandería.
 */
const PATRON = /(a domicilio) 24 horas(?: a domicilio)?/gi;

export function quitar24Horas(texto) {
  return texto.replace(PATRON, '$1');
}

/** Aplica quitar24Horas a todos los textos de un documento (copia nueva). */
export function quitar24HorasDoc(valor) {
  if (typeof valor === 'string') return quitar24Horas(valor);
  if (Array.isArray(valor)) return valor.map(quitar24HorasDoc);
  if (valor && typeof valor === 'object') {
    return Object.fromEntries(Object.entries(valor).map(([k, v]) => [k, quitar24HorasDoc(v)]));
  }
  return valor;
}
