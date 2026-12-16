import Image from "next/image";
import { sendContactMessage } from "./actions";

export const metadata = {
  title: "Contacto | RS-Motor",
};

export default async function ContactoPage({
  searchParams,
}: {
  searchParams: Promise<{ enviado?: string; error?: string }>;
}) {
  const { enviado, error } = await searchParams;

  return (
    <div>
      <section className="relative flex min-h-[40vh] items-center overflow-hidden border-b border-rs-gray-light">
        <Image
          src="/images/contacto/hero.png"
          alt="Atención al cliente RS-Motor"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />
        <div className="relative mx-auto max-w-6xl px-6">
          <h1 className="font-heading text-5xl font-semibold text-white">
            Contacto
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div>
          <p className="leading-relaxed text-rs-muted">
            Bienvenido a RS-Motor, tu concesionario en Málaga. Contamos con
            vehículos de todas las gamas y nuestro equipo te acompaña para
            encontrar el coche que necesitas, con toda la garantía y sin
            sorpresas.
          </p>

          <div className="mt-8 space-y-1">
            <a
              href="tel:+34622299942"
              className="block font-heading text-xl font-semibold text-white hover:text-rs-red"
            >
              622 299 942
            </a>
            <a
              href="tel:+34695809026"
              className="block font-heading text-xl font-semibold text-white hover:text-rs-red"
            >
              695 809 026
            </a>
          </div>

          <div className="mt-6 text-rs-muted">
            <p>hr.garaje67@gmail.com</p>
            <p className="mt-2">
              C. Capitán Marcos García, 6, Bailén-Miraflores
              <br />
              29007 Málaga
            </p>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <span className="text-sm text-rs-muted">Síguenos</span>
            <a
              href="https://www.instagram.com/rs_motor_malaga/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-rs-gray-light text-white transition-colors hover:border-rs-red"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="TikTok"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-rs-gray-light text-white transition-colors hover:border-rs-red"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M16.5 3c.4 2 1.8 3.5 3.8 3.8v2.9c-1.4 0-2.7-.4-3.8-1.2v6.4a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v2.9a2.8 2.8 0 1 0 1.9 2.7V3h2.9Z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          {enviado && (
            <p className="mb-6 rounded-md border border-rs-gray-light bg-rs-gray px-4 py-3 text-sm text-white">
              Mensaje enviado. Te responderemos lo antes posible.
            </p>
          )}
          {error && (
            <p className="mb-6 rounded-md border border-rs-red bg-rs-gray px-4 py-3 text-sm text-white">
              Faltan datos: nombre y teléfono son obligatorios.
            </p>
          )}

          <form action={sendContactMessage} className="flex flex-col gap-4">
            <input
              type="text"
              name="web"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />
            <input
              type="text"
              name="nombre"
              placeholder="Nombre"
              required
              className="rounded-md border border-rs-gray-light bg-rs-gray px-4 py-3 text-white placeholder:text-rs-muted focus:border-rs-red focus:outline-none"
            />
            <input
              type="tel"
              name="telefono"
              placeholder="Teléfono"
              required
              className="rounded-md border border-rs-gray-light bg-rs-gray px-4 py-3 text-white placeholder:text-rs-muted focus:border-rs-red focus:outline-none"
            />
            <textarea
              name="mensaje"
              maxLength={1500}
              placeholder="Mensaje"
              rows={4}
              className="rounded-md border border-rs-gray-light bg-rs-gray px-4 py-3 text-white placeholder:text-rs-muted focus:border-rs-red focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-md bg-rs-red px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
            >
              Enviar
            </button>
          </form>
        </div>
      </div>
      </div>
    </div>
  );
}
