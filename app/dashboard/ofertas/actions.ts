"use server"

import { createClient } from "@/utils/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function getOfertas() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from("ofertas_disciplinas")
        .select(`
      *,
      grade_disciplinas (
        semestre,
        disciplinas (
          nome
        ),
        grades_curriculares (
          titulo
        )
      ),
      professores (
        nome
      )
    `)
        .order("criado_em", { ascending: false })

    if (error) {
        console.error("Erro ao buscar ofertas:", error)
        return []
    }

    return data
}

export async function getOfertaById(id: string) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from("ofertas_disciplinas")
        .select("*")
        .eq("id", id)
        .single()

    if (error) {
        console.error("Erro ao buscar oferta:", error)
        return null
    }

    return data
}

export async function createOferta(formData: FormData) {
    const grade_disciplina_id_str = formData.get("grade_disciplina_id") as string
    const grade_disciplina_id = grade_disciplina_id_str && grade_disciplina_id_str !== "null" ? grade_disciplina_id_str : null
    const professor_id_str = formData.get("professor_id") as string
    const professor_id = professor_id_str && professor_id_str !== "null" ? professor_id_str : null
    const dia_semana_str = formData.get("dia_semana") as string
    const dia_semana = dia_semana_str ? parseInt(dia_semana_str) : null
    const horario_inicio = formData.get("horario_inicio") as string
    const horario_fim = formData.get("horario_fim") as string

    if (!grade_disciplina_id || !horario_inicio || !horario_fim) {
        return { error: "Os campos Grade/Disciplina e horários são obrigatórios" }
    }

    const supabase = await createClient()
    const { error } = await supabase
        .from("ofertas_disciplinas")
        .insert([{ grade_disciplina_id, professor_id, dia_semana, horario_inicio, horario_fim }])

    const returnUrl = formData.get("return_url") as string

    if (error) {
        console.error("Erro ao criar oferta:", error)
        return { error: error.message }
    }

    if (returnUrl) {
        revalidatePath(returnUrl)
        redirect(returnUrl)
    } else {
        revalidatePath("/dashboard/ofertas")
        redirect("/dashboard/ofertas")
    }
}

export async function updateOferta(id: string, formData: FormData) {
    const grade_disciplina_id_str = formData.get("grade_disciplina_id") as string
    const grade_disciplina_id = grade_disciplina_id_str && grade_disciplina_id_str !== "null" ? grade_disciplina_id_str : null
    const professor_id_str = formData.get("professor_id") as string
    const professor_id = professor_id_str && professor_id_str !== "null" ? professor_id_str : null
    const dia_semana_str = formData.get("dia_semana") as string
    const dia_semana = dia_semana_str ? parseInt(dia_semana_str) : null
    const horario_inicio = formData.get("horario_inicio") as string
    const horario_fim = formData.get("horario_fim") as string

    if (!grade_disciplina_id || !horario_inicio || !horario_fim) {
        return { error: "Os campos Grade/Disciplina e horários são obrigatórios" }
    }

    const supabase = await createClient()
    const { error } = await supabase
        .from("ofertas_disciplinas")
        .update({ grade_disciplina_id, professor_id, dia_semana, horario_inicio, horario_fim })
        .eq("id", id)

    const returnUrl = formData.get("return_url") as string

    if (error) {
        console.error("Erro ao atualizar oferta:", error)
        return { error: error.message }
    }

    if (returnUrl) {
        revalidatePath(returnUrl)
        redirect(returnUrl)
    } else {
        revalidatePath("/dashboard/ofertas")
        redirect("/dashboard/ofertas")
    }
}

export async function deleteOferta(id: string, returnUrl?: string) {
    const supabase = await createClient()
    const { error } = await supabase
        .from("ofertas_disciplinas")
        .delete()
        .eq("id", id)

    if (error) {
        console.error("Erro ao deletar oferta:", error)
        return { error: error.message }
    }

    if (returnUrl) {
        revalidatePath(returnUrl)
    } else {
        revalidatePath("/dashboard/ofertas")
    }
}
