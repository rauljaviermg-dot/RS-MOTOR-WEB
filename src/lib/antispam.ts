import { headers } from "next/headers";

// Palabras típicas del spam que llega a los formularios (casino, apuestas, farmacia, SEO...).
const SPAM_WORDS =
  /\b(casino|casinos|bet365|betting|apuestas?|poker|p[óo]ker|slots?|tragaperras|jackpot|bonus|bono de bienvenida|viagra|cialis|crypto|bitcoin|forex|seo|backlinks?|porn|xxx|escort|telegram|whatsapp me|click here|unsubscribe)\b/i;

const LINK = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|xyz|top|click|ru|cn|info|bet|casino)\b)/i;

export const MAX_NOMBRE = 80;
export const MAX_MENSAJE = 1500;
export const MAX_CAMPO = 200;

// Límite por IP: máx. MAX_ENVIOS envíos por ventana. En memoria (por instancia):
// no es infalible en serverless, pero frena ráfagas sin coste de lecturas/escrituras.
const VENTANA_MS = 60 * 60 * 1000;
const MAX_ENVIOS = 4;
const envios = new Map<string, number[]>();

async function ipCliente() {
  const h = await headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "desconocida"
  );
}

function superaLimite(ip: string) {
  const ahora = Date.now();
  const recientes = (envios.get(ip) ?? []).filter((t) => ahora - t < VENTANA_MS);
  recientes.push(ahora);
  envios.set(ip, recientes);
  if (envios.size > 5000) {
    for (const [k, v] of envios) {
      if (v.every((t) => ahora - t >= VENTANA_MS)) envios.delete(k);
    }
  }
  return recientes.length > MAX_ENVIOS;
}

export function telefonoValido(tel: string) {
  if (!/^[+\d\s().-]+$/.test(tel)) return false;
  const digitos = tel.replace(/\D/g, "");
  return digitos.length >= 9 && digitos.length <= 15;
}

/**
 * Devuelve true si el envío parece spam y NO debe guardarse.
 * `textos` son todos los campos de texto libre del formulario.
 */
export async function esSpam(formData: FormData, textos: string[]) {
  // Campo trampa: las personas no lo ven, los bots lo rellenan.
  if (String(formData.get("web") ?? "").trim() !== "") return true;

  const junto = textos.join("\n");
  if (SPAM_WORDS.test(junto)) return true;
  if (LINK.test(junto)) return true;

  return superaLimite(await ipCliente());
}
