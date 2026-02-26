"use server"

import { createClient } from "@/utils/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function getProfessores() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from("professores")
        .select("*")
        .order("nome")

    if (error) {
        console.error("Erro ao buscar professores:", error)
        return []
    }

    return data
}

export async function getProfessorById(id: string) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from("professores")
        .select("*")
        .eq("id", id)
        .single()

    if (error) {
        console.error("Erro ao buscar professor:", error)
        return null
    }

    return data
}

export async function createProfessor(formData: FormData) {
    const nome = formData.get("nome") as string

    if (!nome) {
        return { error: "Nome é obrigatório" }
    }

    const supabase = await createClient()
    const { error } = await supabase
        .from("professores")
        .insert([{ nome }])

    if (error) {
        console.error("Erro ao criar professor:", error)
        return { error: error.message }
    }

    revalidatePath("/dashboard/professores")
    redirect("/dashboard/professores")
}

export async function updateProfessor(id: string, formData: FormData) {
    const nome = formData.get("nome") as string

    if (!nome) {
        return { error: "Nome é obrigatório" }
    }

    const supabase = await createClient()
    const { error } = await supabase
        .from("professores")
        .update({ nome })
        .eq("id", id)

    if (error) {
        console.error("Erro ao atualizar professor:", error)
        return { error: error.message }
    }

    revalidatePath("/dashboard/professores")
    redirect("/dashboard/professores")
}

export async function deleteProfessor(id: string) {
    const supabase = await createClient()
    const { error } = await supabase
        .from("professores")
        .delete()
        .eq("id", id)

    if (error) {
        console.error("Erro ao deletar professor:", error)
        return { error: error.message }
    }

    revalidatePath("/dashboard/professores")
}
