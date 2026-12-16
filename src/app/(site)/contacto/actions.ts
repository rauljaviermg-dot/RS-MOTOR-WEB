"use server";

import { redirect } from "next/navigation";
import { firebaseAdminConfigured, getAdminDb } from "@/lib/firebase/admin";
import { MAX_MENSAJE, MAX_NOMBRE, esSpam, telefonoValido } from "@/lib/antispam";

export async function sendContactMessage(formData: FormData) {
  const nombre = String(formData.get("nombre") ?? "").trim();
  const telefono = String(formData.get("telefono") ?? "").trim();
  const mensaje = String(formData.get("mensaje") ?? "").trim();

  if (
    !nombre ||
    !telefono ||
    nombre.length > MAX_NOMBRE ||
    mensaje.length > MAX_MENSAJE ||
    !telefonoValido(telefono)
  ) {
    redirect("/contacto?error=1");
  }

  // Spam: se responde "enviado" para no dar pistas al bot, pero no se guarda.
  if (await esSpam(formData, [nombre, mensaje])) {
    redirect("/contacto?enviado=1");
  }

  if (firebaseAdminConfigured) {
    const db = getAdminDb();
    await db.collection("mensajes").add({
      nombre,
      telefono,
      mensaje,
      leido: false,
      createdAt: Date.now(),
    });
  }

  redirect("/contacto?enviado=1");
}
