import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Shield,
  ShieldCheck,
  Sparkles,
  Truck,
  Headphones,
  RefreshCw,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_path: string | null;
  cover_path: string | null;
  sort_order: number;
}

const benefits = [
  {
    icon: Truck,
    title: "Opciones de entrega",
    description: "Entrega a domicilio o recogida acordada.",
  },
  {
    icon: Headphones,
    title: "Atención cercana",
    description: "Te ayudaremos a resolver tus dudas.",
  },
  {
    icon: RefreshCw,
    title: "Compra con claridad",
    description: "Información transparente antes de confirmar.",
  },
];

export default async function Home() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("categories")
    .select(
      "id, name, slug, description, image_path, cover_path, sort_order"
    )
    .eq("is_active", true)
    .is("parent_id", null)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Error cargando categorías:", error.message);
  }

  const categories: Category[] = (data ?? []).map((category) => ({
    ...category,
    image_path: category.image_path ?? null,
    cover_path: category.cover_path ?? null,
    description: category.description ?? null,
  }));

  return (
    <main className="min-h-screen overflow-hidden bg-[#080b12] text-white">
      <div className="border-b border-white/10 bg-[#0d1420] px-4 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-200 sm:text-xs">
        LYCANTRIX · Tu tienda, sin fronteras
      </div>

      <header className="relative z-20 border-b border-white/10 bg-[#080b12]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link href="/" className="group flex shrink-0 items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/40 bg-blue-500/10 text-blue-300 transition group-hover:bg-blue-500/20">
              <Shield size={25} strokeWidth={1.8} />
            </span>

            <span>
              <span className="block text-xl font-black tracking-[0.16em]">
                LYCANTRIX
              </span>
              <span className="block text-[9px] font-semibold uppercase tracking-[0.28em] text-gray-500">
                Tu tienda, sin fronteras
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-gray-300 md:flex">
            <Link href="#inicio" className="transition hover:text-blue-300">
              Inicio
            </Link>
            <Link href="#categorias" className="transition hover:text-blue-300">
              Categorías
            </Link>
            <Link href="#colecciones" className="transition hover:text-blue-300">
              Colecciones
            </Link>
            <Link href="#nosotros" className="transition hover:text-blue-300">
              Nosotros
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/admin/login"
              title="Acceso de administración"
              aria-label="Iniciar sesión como administrador"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-gray-300 transition hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-blue-300"
            >
              <ShieldCheck size={19} />
            </Link>

            <Link
              href="#categorias"
              className="flex items-center gap-2 rounded-full border border-blue-400/40 bg-blue-500 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-400 sm:px-5 sm:text-sm"
            >
              Explorar
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <nav className="flex gap-6 overflow-x-auto border-t border-white/5 px-5 py-3 text-xs font-medium text-gray-400 md:hidden">
          <Link href="#inicio" className="whitespace-nowrap hover:text-white">
            Inicio
          </Link>
          <Link href="#categorias" className="whitespace-nowrap hover:text-white">
            Categorías
          </Link>
          <Link href="#colecciones" className="whitespace-nowrap hover:text-white">
            Colecciones
          </Link>
          <Link href="#nosotros" className="whitespace-nowrap hover:text-white">
            Nosotros
          </Link>
        </nav>
      </header>

      <section
        id="inicio"
        className="relative flex min-h-[620px] items-center border-b border-white/10 bg-cover bg-center sm:min-h-[690px]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(8,11,18,0.98) 0%, rgba(8,11,18,0.88) 42%, rgba(8,11,18,0.28) 100%), url('https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2000&q=90')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#080b12] via-transparent to-[#080b12]/20" />

        <div className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-200 sm:text-xs">
              <Sparkles size={14} />
              Descubre LYCANTRIX
            </div>

            <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-blue-300 sm:text-sm">
              Estilo · Tecnología · Vida diaria
            </p>

            <h1 className="text-5xl font-black leading-[0.98] tracking-tight sm:text-7xl lg:text-8xl">
              TU ESTILO.
              <br />
              <span className="text-blue-400">TU MUNDO.</span>
              <br />
              SIN LÍMITES.
            </h1>

            <p className="mt-7 max-w-lg text-sm leading-7 text-gray-300 sm:text-base">
              Encuentra productos para tu estilo y tu día a día.
              Estamos construyendo una tienda donde descubrir, elegir
              y comprar sea sencillo.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="#categorias"
                className="inline-flex items-center gap-3 rounded-lg bg-blue-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-blue-400"
              >
                Explorar categorías
                <ArrowRight size={18} />
              </Link>

              <Link
                href="#nosotros"
                className="inline-flex items-center gap-3 rounded-lg border border-white/20 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10"
              >
                Conocer la marca
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-6">
              <div>
                <p className="text-xl font-black text-white">01</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-gray-400">
                  Una marca
                </p>
              </div>

              <div>
                <p className="text-xl font-black text-white">∞</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-gray-400">
                  Posibilidades
                </p>
              </div>

              <div>
                <p className="text-xl font-black text-white">CO</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-gray-400">
                  Hecho para Colombia
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60 lg:flex">
          <span className="h-px w-12 bg-blue-400" />
          Explora nuevas posibilidades
        </div>
      </section>

      <section
        id="categorias"
        className="mx-auto max-w-7xl px-5 py-24 sm:px-8"
      >
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
              Encuentra lo que buscas
            </p>

            <h2 className="text-3xl font-black tracking-tight sm:text-5xl">
              EXPLORA POR{" "}
              <span className="text-blue-400">CATEGORÍA.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-gray-400">
            Diferentes categorías, nuevas posibilidades y productos
            para distintos momentos de tu vida.
          </p>
        </div>

        {error ? (
          <div className="rounded-2xl border border-red-400/20 bg-red-500/5 p-8 text-center">
            <p className="font-semibold text-white">
              No pudimos cargar las categorías.
            </p>
            <p className="mt-2 text-sm text-gray-400">
              Inténtalo nuevamente más tarde.
            </p>
          </div>
        ) : categories.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#111722] px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
              <Shield size={27} />
            </div>

            <h3 className="mt-5 text-xl font-bold">
              Estamos preparando nuestras categorías.
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-400">
              Muy pronto encontrarás aquí nuestros productos y colecciones.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => {
              const imagePath =
                category.cover_path || category.image_path;

              const imageUrl = imagePath
                ? supabase.storage
                    .from("category-images")
                    .getPublicUrl(imagePath).data.publicUrl
                : null;

              return (
                <Link
                  key={category.id}
                  href="#colecciones"
                  className="group relative min-h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-[#111722]"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: imageUrl
                        ? `linear-gradient(180deg, rgba(8,11,18,0.02) 15%, rgba(8,11,18,0.92) 100%), url('${imageUrl}')`
                        : "linear-gradient(145deg, #15243b, #080b12)",
                    }}
                  />

                  <div className="absolute inset-0 bg-blue-950/10 transition group-hover:bg-blue-950/25" />

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="mb-3 text-xs font-bold tracking-[0.2em] text-blue-300">
                      {String(index + 1).padStart(2, "0")}
                    </p>

                    <h3 className="text-2xl font-black">
                      {category.name}
                    </h3>

                    <p className="mt-2 text-sm text-gray-300">
                      {category.description ||
                        "Descubre los productos de esta categoría."}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
                      Descubrir
                      <ArrowUpRight
                        size={16}
                        className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section
        id="colecciones"
        className="border-y border-white/10 bg-[#0d1420] px-5 py-24 sm:px-8"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
              Nuestro próximo capítulo
            </p>

            <h2 className="text-4xl font-black leading-tight sm:text-6xl">
              ALGO NUEVO
              <br />
              <span className="text-blue-400">ESTÁ LLEGANDO.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
              Estamos preparando nuestro catálogo para ofrecerte una
              experiencia de compra clara, organizada y con productos
              seleccionados. Muy pronto podrás descubrir las primeras
              referencias disponibles.
            </p>

            <Link
              href="#nosotros"
              className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-blue-300 transition hover:text-white"
            >
              Descubre nuestra filosofía
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-2xl border border-blue-400/20 bg-[#080b12] p-8 sm:p-12">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">
                  LYCANTRIX
                </span>
                <Shield size={27} className="text-blue-400" />
              </div>

              <div className="py-16 text-center sm:py-20">
                <p className="text-6xl font-black tracking-tighter text-white sm:text-8xl">
                  L<span className="text-blue-400">X</span>
                </p>

                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.35em] text-gray-400">
                  Tu tienda, sin fronteras
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-5 text-[10px] uppercase tracking-[0.18em] text-gray-500">
                <span>Una nueva experiencia</span>
                <span>Desde Colombia</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="nosotros"
        className="mx-auto max-w-7xl px-5 py-24 sm:px-8"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
            Nuestra identidad
          </p>

          <h2 className="text-3xl font-black sm:text-5xl">
            MÁS QUE UNA TIENDA.
            <br />
            <span className="text-blue-400">UNA VISIÓN.</span>
          </h2>

          <p className="mt-6 text-sm leading-7 text-gray-400 sm:text-base">
            LYCANTRIX nace con la idea de acercar productos de diferentes
            categorías a las personas, con una identidad propia, atención
            responsable y una experiencia de compra en la que la confianza
            sea lo primero.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="rounded-2xl border border-white/10 bg-[#111722] p-7 transition hover:border-blue-400/40"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                  <Icon size={23} />
                </div>

                <h3 className="text-lg font-bold">{benefit.title}</h3>

                <p className="mt-2 text-sm leading-6 text-gray-400">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#05070c] px-5 py-12 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Shield size={25} className="text-blue-400" />
              <span className="text-xl font-black tracking-[0.16em]">
                LYCANTRIX
              </span>
            </Link>

            <p className="mt-3 text-xs text-gray-500">
              Tu tienda, sin fronteras.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-gray-400">
            <Link href="#inicio" className="transition hover:text-white">
              Inicio
            </Link>
            <Link href="#categorias" className="transition hover:text-white">
              Categorías
            </Link>
            <Link href="#nosotros" className="transition hover:text-white">
              Nosotros
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-[10px] text-gray-600 sm:text-left">
          © 2026 LYCANTRIX. Todos los derechos reservados.
        </div>
      </footer>
    </main>
  );
}
