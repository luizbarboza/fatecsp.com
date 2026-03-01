"use server"

import { createClient } from "@/utils/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function getGrades() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from("grades_curriculares")
        .select(`
      *,
      cursos (
        nome
      )
    `)
        .order("titulo")

    if (error) {
        console.error("Erro ao buscar grades:", error)
        return []
    }

    return data
}

export async function getGradeById(id: string) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from("grades_curriculares")
        .select("*")
        .eq("id", id)
        .single()

    if (error) {
        console.error("Erro ao buscar grade:", error)
        return null
    }

    return data
}

export async function createGrade(formData: FormData) {
    const titulo = formData.get("titulo") as string
    const turno = formData.get("turno") as 'Manhã' | 'Tarde' | 'Noite' | 'EaD' | null
    const curso_id_str = formData.get("curso_id") as string
    const curso_id = curso_id_str && curso_id_str !== "null" ? curso_id_str : null

    if (!titulo) {
        return { error: "Título é obrigatório" }
    }

    if (!curso_id) {
        return { error: "Curso é obrigatório" }
    }

    const supabase = await createClient()
    const { error } = await supabase
        .from("grades_curriculares")
        .insert([{ titulo, turno, curso_id }])

    if (error) {
        console.error("Erro ao criar grade:", error)
        return { error: error.message }
    }

    revalidatePath("/dashboard/grades")
    redirect("/dashboard/grades")
}

export async function updateGrade(id: string, formData: FormData) {
    const titulo = formData.get("titulo") as string
    const turno = formData.get("turno") as 'Manhã' | 'Tarde' | 'Noite' | 'EaD' | null
    const curso_id_str = formData.get("curso_id") as string
    const curso_id = curso_id_str && curso_id_str !== "null" ? curso_id_str : null

    if (!titulo) {
        return { error: "Título é obrigatório" }
    }

    if (!curso_id) {
        return { error: "Curso é obrigatório" }
    }

    const supabase = await createClient()
    const { error } = await supabase
        .from("grades_curriculares")
        .update({ titulo, turno, curso_id })
        .eq("id", id)

    if (error) {
        console.error("Erro ao atualizar grade:", error)
        return { error: error.message }
    }

    revalidatePath("/dashboard/grades")
    redirect("/dashboard/grades")
}

export async function deleteGrade(id: string) {
    const supabase = await createClient()
    const { error } = await supabase
        .from("grades_curriculares")
        .delete()
        .eq("id", id)

    if (error) {
        console.error("Erro ao deletar grade:", error)
        return { error: error.message }
    }

    revalidatePath("/dashboard/grades")
}

// --- Grade Disciplinas ---

export async function getGradeDisciplinas(gradeId: string) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from("grade_disciplinas")
        .select(`
      *,
      disciplinas (
        nome,
        ementa,
        codigo
      )
    `)
        .eq("grade_id", gradeId)
        .order("semestre", { ascending: true })

    if (error) {
        console.error("Erro ao buscar disciplinas da grade:", error)
        return []
    }

    return data
}

export async function getTodasGradeDisciplinas() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from("grade_disciplinas")
        .select(`
      *,
      disciplinas (
        nome,
        codigo
      ),
      grades_curriculares(
        titulo
      )
    `)
        .order("grade_id", { ascending: true })

    if (error) {
        console.error("Erro ao buscar disciplinas de grades:", error)
        return []
    }

    return data
}

export async function addDisciplinaToGrade(formData: FormData) {
    const grade_id = formData.get("grade_id") as string
    const disciplina_id = formData.get("disciplina_id") as string
    const semestre_str = formData.get("semestre") as string
    const semestre = semestre_str ? parseInt(semestre_str) : null

    if (!grade_id || !disciplina_id) {
        return { error: "Grade ou Disciplina faltando" }
    }

    const supabase = await createClient()
    const { error } = await supabase
        .from("grade_disciplinas")
        .insert([{ grade_id, disciplina_id, semestre }])

    if (error) {
        console.error("Erro ao vincular disciplina:", error)
        return { error: error.message }
    }

    revalidatePath(`/dashboard/grades/${grade_id}`)
}

export async function removeDisciplinaFromGrade(gradeId: string, id: string) {
    const supabase = await createClient()
    const { error } = await supabase
        .from("grade_disciplinas")
        .delete()
        .eq("id", id)

    if (error) {
        console.error("Erro ao remover disciplina da grade:", error)
        return { error: error.message }
    }

    revalidatePath(`/dashboard/grades/${gradeId}`)
}

export async function getGradeOfertas(gradeId: string) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from("ofertas_disciplinas")
        .select(`
            *,
            grade_disciplinas!inner (
                grade_id,
                semestre,
                disciplinas (
                    nome,
                    codigo
                )
            ),
            professores ( nome )
        `)
        .eq("grade_disciplinas.grade_id", gradeId)

    if (error) {
        console.error("Erro ao buscar ofertas por grade:", error)
        return []
    }

    return data
}
