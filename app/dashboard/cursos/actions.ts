"use server"

import { createClient } from "@/utils/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function getCursos() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from("cursos")
        .select("*")
        .order("nome")

    if (error) {
        console.error("Erro ao buscar cursos:", error)
        return []
    }

    return data
}

export async function getCursoById(id: string) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from("cursos")
        .select("*")
        .eq("id", id)
        .single()

    if (error) {
        console.error("Erro ao buscar curso:", error)
        return null
    }

    return data
}

export async function createCurso(formData: FormData) {
    const nome = formData.get("nome") as string
    const descricao = formData.get("descricao") as string | null

    if (!nome) {
        return { error: "Nome é obrigatório" }
    }

    const supabase = await createClient()
    const { error } = await supabase
        .from("cursos")
        .insert([{ nome, descricao }])

    if (error) {
        console.error("Erro ao criar curso:", error)
        return { error: error.message }
    }

    revalidatePath("/dashboard/cursos")
    redirect("/dashboard/cursos")
}

export async function updateCurso(id: string, formData: FormData) {
    const nome = formData.get("nome") as string
    const descricao = formData.get("descricao") as string | null

    if (!nome) {
        return { error: "Nome é obrigatório" }
    }

    const supabase = await createClient()
    const { error } = await supabase
        .from("cursos")
        .update({ nome, descricao })
        .eq("id", id)

    if (error) {
        console.error("Erro ao atualizar curso:", error)
        return { error: error.message }
    }

    revalidatePath("/dashboard/cursos")
    redirect("/dashboard/cursos")
}

export async function deleteCurso(id: string) {
    const supabase = await createClient()
    const { error } = await supabase
        .from("cursos")
        .delete()
        .eq("id", id)

    if (error) {
        console.error("Erro ao deletar curso:", error)
        return { error: error.message }
    }

    revalidatePath("/dashboard/cursos")
}
