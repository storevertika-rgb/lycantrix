"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

async function authorize() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data } = await supabase.rpc("is_admin")
  if (data !== true) return null

  return supabase
}

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export async function saveCategory(formData: FormData) {
  const supabase = await authorize()
  if (!supabase) return { success: false, message: "No tienes permisos de administrador." }

  const id = String(formData.get("id") || "")
  const name = String(formData.get("name") || "").trim()
  const description = String(formData.get("description") || "").trim()
  const parentValue = String(formData.get("parent_id") || "")
  const imagePath = String(formData.get("image_path") || "")
  const sortOrder = Number(formData.get("sort_order") || 0)

  if (!name) return { success: false, message: "Escribe el nombre de la categoría." }

  const values = {
    name,
    slug: slugify(name),
    description,
    parent_id: parentValue || null,
    image_path: imagePath || null,
    sort_order: Number.isFinite(sortOrder) ? sortOrder : 0,
  }

  const query = id
    ? supabase.from("categories").update(values).eq("id", id)
    : supabase.from("categories").insert({ ...values, is_active: true })

  const { error } = await query

  if (error) {
    return { success: false, message: error.message }
  }

  revalidatePath("/admin")
  revalidatePath("/admin/categories")
  revalidatePath("/")

  return { success: true, message: id ? "Categoría actualizada." : "Categoría creada." }
}

export async function toggleCategory(id: string, active: boolean) {
  const supabase = await authorize()
  if (!supabase) return { success: false, message: "No tienes permisos de administrador." }

  const { error } = await supabase
    .from("categories")
    .update({ is_active: active })
    .eq("id", id)

  if (error) return { success: false, message: error.message }

  revalidatePath("/admin/categories")
  revalidatePath("/")

  return { success: true, message: active ? "Categoría activada." : "Categoría desactivada." }
}
