"use server"

import { createClient } from "@/utils/supabase/server"

export async function getPublicOfertas(query?: string, disciplinaId?: string) {
  const supabase = await createClient()
  let dbQuery = supabase
    .from("ofertas_disciplinas")
    .select(`
      *,
      grade_disciplinas (
        semestre,
        disciplinas (
          nome,
          codigo
        ),
        grades_curriculares (
          titulo,
          cursos (
            nome
          )
        )
      ),
      professores ( nome )
    `)
    .order("criado_em", { ascending: false })

  // We will just fetch everything and filter in memory for now because we have a small dataset
  // and Deep Supabase ILIKE on nested tables can be annoying without views.
  // It's scalable enough for a school scenario, but a view `vw_busca_ofertas` would be better long term

  const { data, error } = await dbQuery

  if (error) {
    console.error("Erro ao buscar ofertas públicas:", error)
    return []
  }

  // Filtrar em memória se necessário para garantir o funcionamento com joins comleplexos no ilike
  let filteredData = data || []
  if (query) {
    filteredData = filteredData.filter(d => {
      // @ts-ignore
      const disc = d.grade_disciplinas?.disciplinas?.nome?.toLowerCase() || "";
      // @ts-ignore
      const prof = d.professores?.nome?.toLowerCase() || "";
      // @ts-ignore
      const curso = d.grade_disciplinas?.grades_curriculares?.cursos?.nome?.toLowerCase() || "";
      // @ts-ignore
      const grade = d.grade_disciplinas?.grades_curriculares?.titulo?.toLowerCase() || "";

      const term = query.toLowerCase();
      return disc.includes(term) || prof.includes(term) || curso.includes(term) || grade.includes(term);
    })
  }

  if (disciplinaId) {
    filteredData = filteredData.filter(d => {
      // @ts-ignore
      return d.grade_disciplinas?.disciplina_id === disciplinaId
    })
  }

  return filteredData
}

export async function getPublicCursos(query?: string) {
  const supabase = await createClient()
  let dbQuery = supabase
    .from("cursos")
    .select("*")
    .order("nome")

  if (query) {
    dbQuery = dbQuery.ilike('nome', `%${query}%`)
  }

  const { data, error } = await dbQuery

  if (error) {
    console.error("Erro ao buscar cursos públicos:", error)
    return []
  }

  return data
}

export async function getPublicDisciplinas(query?: string) {
  const supabase = await createClient()
  let dbQuery = supabase
    .from("disciplinas")
    .select("*")
    .order("nome")

  if (query) {
    dbQuery = dbQuery.ilike('nome', `%${query}%`)
  }

  const { data, error } = await dbQuery

  if (error) {
    console.error("Erro ao buscar disciplinas públicas:", error)
    return []
  }

  return data
}

export async function getPublicGrades(query?: string, cursoId?: string) {
  const supabase = await createClient()
  let dbQuery = supabase
    .from("grades_curriculares")
    .select(`
            *,
            cursos (nome)
        `)
    .order("titulo")

  if (query) {
    dbQuery = dbQuery.ilike('titulo', `%${query}%`)
  }

  if (cursoId) {
    dbQuery = dbQuery.eq("curso_id", cursoId)
  }

  const { data, error } = await dbQuery

  if (error) {
    console.error("Erro ao buscar grades públicas:", error)
    return []
  }

  return data
}

export async function getPublicGradeById(id: string) {
  const supabase = await createClient()
  // Fetch Grade
  const { data: grade, error: gradeError } = await supabase
    .from("grades_curriculares")
    .select(`
            *,
            cursos (nome)
        `)
    .eq("id", id)
    .single()

  if (gradeError || !grade) {
    console.error("Erro ao buscar grade pública:", gradeError)
    return null
  }

  // Fetch Grade Disciplinas
  const { data: disciplinas, error: discError } = await supabase
    .from("grade_disciplinas")
    .select(`
            *,
            disciplinas (*)
        `)
    .eq("grade_id", id)
    .order("semestre", { ascending: true })

  if (discError) {
    console.error("Erro ao buscar disciplinas da grade pública:", discError)
  }

  return {
    ...grade,
    grade_disciplinas: disciplinas || []
  }
}

export async function getPublicOfertasByGradeId(gradeId: string) {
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
