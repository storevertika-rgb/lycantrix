export const instant = false

import Link from "next/link"
import { redirect } from "next/navigation"
import { ArrowLeft, Tags } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import CategoryManager from "./category-manager"

export default async function CategoriesPage() {
  const supabase = await createClient()

  const { data: { user }, error: userError } = await supabase.auth.getUser()
  if (userError || !user) redirect("/admin/login")

  const { data: isAdmin, error: adminError } = await supabase.rpc("is_admin")
  if (adminError || isAdmin !== true) redirect("/admin/login?error=unauthorized")

  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, description, image_path, cover_path, parent_id, sort_order, is_active")
    .order("sort_order", { ascending: true })

  if (error) {
    return (
      <main className="min-h-screen bg-[#080b12] p-8 text-white">
        <h1 className="text-xl font-bold">No se pudieron cargar las categorías</h1>
        <p className="mt-3 text-sm text-red-400">{error.message}</p>
        <Link href="/admin" className="mt-6 inline-block text-blue-400">Volver al panel</Link>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#080b12] px-5 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Link href="/admin" className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white">
          <ArrowLeft size={16} /> Volver al panel
        </Link>

        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
            <Tags size={23} />
          </div>
          <div>
            <p className="text-xs font-bold tracking-widest text-blue-400">LYCANTRIX / COMERCIO</p>
            <h1 className="mt-1 text-2xl font-black sm:text-3xl">Categorías y subcategorías</h1>
            <p className="mt-1 text-sm text-gray-500">Organiza las secciones de tu tienda.</p>
          </div>
        </div>

        <CategoryManager categories={data || []} />
      </div>
    </main>
  )
}
