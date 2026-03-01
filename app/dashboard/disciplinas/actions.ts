"use server"

import { createClient } from "@/utils/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function getDisciplinas() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from("disciplinas")
        .select(`
      *
    `)
        .order("nome")

    if (error) {
        console.error("Erro ao buscar disciplinas:", error)
        return []
    }

    return data
}

export async function getDisciplinaById(id: string) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from("disciplinas")
        .select("*")
        .eq("id", id)
        .single()

    if (error) {
        console.error("Erro ao buscar disciplina:", error)
        return null
    }

    return data
}

export async function createDisciplina(formData: FormData) {
    const nome = formData.get("nome") as string
    const codigo = formData.get("codigo") as string | null
    const ementa = formData.get("ementa") as string | null

    if (!nome) {
        return { error: "Nome é obrigatório" }
    }

    const supabase = await createClient()
    const { error } = await supabase
        .from("disciplinas")
        .insert([{ nome, codigo, ementa }])

    if (error) {
        console.error("Erro ao criar disciplina:", error)
        return { error: error.message }
    }

    revalidatePath("/dashboard/disciplinas")
    redirect("/dashboard/disciplinas")
}

export async function updateDisciplina(id: string, formData: FormData) {
    const nome = formData.get("nome") as string
    const codigo = formData.get("codigo") as string | null
    const ementa = formData.get("ementa") as string | null

    if (!nome) {
        return { error: "Nome é obrigatório" }
    }

    const supabase = await createClient()
    const { error } = await supabase
        .from("disciplinas")
        .update({ nome, codigo, ementa })
        .eq("id", id)

    if (error) {
        console.error("Erro ao atualizar disciplina:", error)
        return { error: error.message }
    }

    revalidatePath("/dashboard/disciplinas")
    redirect("/dashboard/disciplinas")
}

export async function deleteDisciplina(id: string) {
    const supabase = await createClient()
    const { error } = await supabase
        .from("disciplinas")
        .delete()
        .eq("id", id)

    if (error) {
        console.error("Erro ao deletar disciplina:", error)
        return { error: error.message }
    }

    revalidatePath("/dashboard/disciplinas")
}
