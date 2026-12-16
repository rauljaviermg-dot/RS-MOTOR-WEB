import { cars as seedCars, type Car } from "@/lib/cars";
import { firebaseAdminConfigured, getAdminDb } from "@/lib/firebase/admin";

type CarDoc = {
  slug: string;
  marca: string;
  modelo: string;
  titulo: string;
  precio: number;
  anio: number | null;
  km: number;
  motor: string | null;
  transmision: string | null;
  descripcion: string | null;
  fotos: string[] | null;
  destacado: boolean;
  tipo: "stock" | "transporter";
  estado?: "disponible" | "reservado" | "vendido" | null;
  createdAt?: number | null;
  vendidoAt?: number | null;
};

// Orden del listado: disponibles arriba, reservados después y vendidos al final.
const RANGO_ESTADO = { disponible: 0, reservado: 1, vendido: 2 } as const;

function ordenarStock(docs: CarDoc[]): CarDoc[] {
  return [...docs].sort((a, b) => {
    const ra = RANGO_ESTADO[a.estado ?? "disponible"];
    const rb = RANGO_ESTADO[b.estado ?? "disponible"];
    if (ra !== rb) return ra - rb;

    // Entre vendidos: el último vendido primero; los que no tienen fecha de venta
    // (vendidos antes de esta mejora) van detrás, por fecha de alta.
    if (ra === 2) {
      const va = a.vendidoAt ?? 0;
      const vb = b.vendidoAt ?? 0;
      if (va !== vb) return vb - va;
    }
    return (b.createdAt ?? 0) - (a.createdAt ?? 0);
  });
}

function mapDoc(doc: CarDoc): Car {
  return {
    slug: doc.slug,
    marca: doc.marca,
    modelo: doc.modelo,
    titulo: doc.titulo,
    precio: doc.precio,
    anio: doc.anio ?? new Date().getFullYear(),
    km: doc.km,
    motor: doc.motor ?? "",
    transmision: doc.transmision ?? "",
    descripcion: doc.descripcion ?? "",
    fotos: doc.fotos ?? [],
    destacado: doc.destacado,
    tipo: doc.tipo,
    estado: doc.estado ?? "disponible",
  };
}

export async function getCars(): Promise<Car[]> {
  if (!firebaseAdminConfigured) return seedCars;

  try {
    const db = getAdminDb();
    const snapshot = await db.collection("cars").orderBy("createdAt", "desc").get();

    if (snapshot.empty) return seedCars;
    return ordenarStock(snapshot.docs.map((doc) => doc.data() as CarDoc)).map(mapDoc);
  } catch (error) {
    console.error("No se pudo leer Firestore, usando datos de ejemplo:", error);
    return seedCars;
  }
}

export async function getCarBySlug(slug: string): Promise<Car | undefined> {
  if (!firebaseAdminConfigured) return seedCars.find((c) => c.slug === slug);

  try {
    const db = getAdminDb();
    const snapshot = await db.collection("cars").where("slug", "==", slug).limit(1).get();

    if (snapshot.empty) return seedCars.find((c) => c.slug === slug);
    return mapDoc(snapshot.docs[0].data() as CarDoc);
  } catch (error) {
    console.error("No se pudo leer Firestore, usando datos de ejemplo:", error);
    return seedCars.find((c) => c.slug === slug);
  }
}
