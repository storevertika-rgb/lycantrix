"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { saveCategory, toggleCategory } from "./actions"
import { FolderPlus, Pencil, Power, ImagePlus, X, Check, LoaderCircle } from "lucide-react"

type Category = {
  id: string
  name: string
  slug: string
  description: string | null
  image_path: string | null
  cover_path: string | null
  parent_id: string | null
  sort_order: number
  is_active: boolean
}

export default function CategoryManager({ categories }: { categories: Category[] }) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [editing, setEditing] = useState<Category | null>(null)
  const [message, setMessage] = useState("")
  const [imagePath, setImagePath] = useState("")
  const [uploading, setUploading] = useState(false)

  const parents = categories.filter((category) => category.id !== editing?.id)

  async function handleSubmit(formData: FormData) {
    setMessage("")
    formData.set("id", editing?.id || "")
    formData.set("image_path", imagePath)

    startTransition(async () => {
      const result = await saveCategory(formData)
      setMessage(result.message)

      if (result.success) {
        setEditing(null)
        setImagePath("")
        router.refresh()
      }
    })
  }

  async function handleImage(file?: File) {
    if (!file) return

    if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type)) {
      setMessage("Formato no permitido. Usa JPG, PNG, WebP o AVIF.")
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("La imagen no puede superar los 5 MB.")
      return
    }

    setUploading(true)
    setMessage("")

    const extension = file.name.split(".").pop()?.toLowerCase() || "jpg"
    const path = `categories/${crypto.randomUUID()}.${extension}`
    const supabase = createClient()

    const { error } = await supabase.storage
      .from("category-images")
      .upload(path, file, { contentType: file.type, upsert: false })

    setUploading(false)

    if (error) {
      setMessage("No se pudo subir la imagen: " + error.message)
      return
    }

    setImagePath(path)
    setMessage("Imagen cargada correctamente.")
  }

  function editCategory(category: Category) {
    setEditing(category)
    setImagePath(category.image_path || category.cover_path || "")
    setMessage("")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function resetForm() {
    setEditing(null)
    setImagePath("")
    setMessage("")
  }

  function changeStatus(category: Category) {
    startTransition(async () => {
      const result = await toggleCategory(category.id, !category.is_active)
      setMessage(result.message)
      router.refresh()
    })
  }

  const imageUrl = (path: string | null) => {
    if (!path) return null
    return createClient().storage.from("category-images").getPublicUrl(path).data.publicUrl
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[380px_1fr]">
      <section className="h-fit rounded-2xl border border-white/10 bg-[#111722] p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
            <FolderPlus size={21} />
          </div>
          <div>
            <h2 className="font-bold">{editing ? "Editar categoría" : "Nueva categoría"}</h2>
            <p className="text-xs text-gray-500">Completa la información</p>
          </div>
        </div>

        <form action={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-300">Nombre</label>
            <input
              key={editing?.id || "new-name"}
              name="name"
              required
              defaultValue={editing?.name || ""}
              placeholder="Ej. Moda y ropa"
              className="w-full rounded-lg border border-white/10 bg-[#080b12] px-3 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-300">Descripción</label>
            <textarea
              key={editing?.id || "new-description"}
              name="description"
              rows={3}
              defaultValue={editing?.description || ""}
              placeholder="Describe esta categoría..."
              className="w-full resize-y rounded-lg border border-white/10 bg-[#080b12] px-3 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-300">Categoría principal</label>
            <select
              key={editing?.id || "new-parent"}
              name="parent_id"
              defaultValue={editing?.parent_id || ""}
              className="w-full rounded-lg border border-white/10 bg-[#080b12] px-3 py-3 text-sm outline-none focus:border-blue-500"
            >
              <option value="">Ninguna (categoría principal)</option>
              {parents.map((category) => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-300">Orden de aparición</label>
            <input
              key={editing?.id || "new-order"}
              name="sort_order"
              type="number"
              defaultValue={editing?.sort_order ?? categories.length + 1}
              className="w-full rounded-lg border border-white/10 bg-[#080b12] px-3 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-300">Imagen de categoría</label>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-white/20 bg-[#080b12] px-4 py-4 text-sm text-gray-400 hover:border-blue-500 hover:text-blue-400">
              {uploading ? <LoaderCircle className="animate-spin" size={18} /> : <ImagePlus size={18} />}
              {uploading ? "Subiendo imagen..." : "Seleccionar imagen"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                className="hidden"
                disabled={uploading}
                onChange={(event) => handleImage(event.target.files?.[0])}
              />
            </label>
            {imagePath && <p className="mt-2 break-all text-xs text-green-400">Imagen lista: {imagePath}</p>}
            <p className="mt-2 text-[11px] text-gray-600">JPG, PNG, WebP o AVIF. Máximo 5 MB.</p>
          </div>

          {message && (
            <p className="rounded-lg border border-white/10 bg-white/5 p-3 text-xs text-gray-300">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={pending || uploading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-500 disabled:opacity-50"
          >
            {pending ? <LoaderCircle className="animate-spin" size={17} /> : <Check size={17} />}
            {editing ? "Guardar cambios" : "Crear categoría"}
          </button>

          {editing && (
            <button
              type="button"
              onClick={resetForm}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-sm text-gray-400 hover:bg-white/5"
            >
              <X size={16} /> Cancelar edición
            </button>
          )}
        </form>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">Categorías registradas</h2>
            <p className="mt-1 text-xs text-gray-500">{categories.length} en total</p>
          </div>
        </div>

        <div className="space-y-3">
          {categories.map((category) => {
            const parent = categories.find((item) => item.id === category.parent_id)
            const path = category.cover_path || category.image_path

            return (
              <article key={category.id} className="flex flex-col gap-4 rounded-xl border border-white/10 bg-[#111722] p-4 sm:flex-row sm:items-center">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white/5">
                  {path ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={imageUrl(path) || ""} alt={category.name} className="h-full w-full object-cover" />
                  ) : (
                    <ImagePlus className="text-gray-600" size={22} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold">{category.name}</h3>
                    <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${category.is_active ? "bg-green-500/10 text-green-400" : "bg-gray-500/10 text-gray-400"}`}>
                      {category.is_active ? "ACTIVA" : "INACTIVA"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">{parent ? `Subcategoría de ${parent.name}` : "Categoría principal"} · Orden {category.sort_order}</p>
                  <p className="mt-1 truncate text-xs text-gray-400">{category.description || "Sin descripción"}</p>
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => editCategory(category)}
                    className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-300 hover:border-blue-500/40 hover:text-blue-400"
                  >
                    <Pencil size={14} /> Editar
                  </button>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => changeStatus(category)}
                    className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-300 hover:border-yellow-500/40 hover:text-yellow-400 disabled:opacity-50"
                  >
                    <Power size={14} /> {category.is_active ? "Desactivar" : "Activar"}
                  </button>
                </div>
              </article>
            )
          })}

          {categories.length === 0 && (
            <div className="rounded-xl border border-dashed border-white/10 p-10 text-center text-sm text-gray-500">
              Todavía no hay categorías registradas.
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
