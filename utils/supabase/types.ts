export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            professores: {
                Row: {
                    id: string
                    nome: string
                    criado_em: string
                }
                Insert: {
                    id?: string
                    nome: string
                    criado_em?: string
                }
                Update: {
                    id?: string
                    nome?: string
                    criado_em?: string
                }
            }
            cursos: {
                Row: {
                    id: string
                    nome: string
                    descricao: string | null
                    criado_em: string
                }
                Insert: {
                    id?: string
                    nome: string
                    descricao?: string | null
                    criado_em?: string
                }
                Update: {
                    id?: string
                    nome?: string
                    descricao?: string | null
                    criado_em?: string
                }
            }
            grades_curriculares: {
                Row: {
                    id: string
                    curso_id: string | null
                    turno: 'Manhã' | 'Tarde' | 'Noite' | 'EaD' | null
                    titulo: string
                    criado_em: string
                }
                Insert: {
                    id?: string
                    curso_id?: string | null
                    turno?: 'Manhã' | 'Tarde' | 'Noite' | 'EaD' | null
                    titulo: string
                    criado_em?: string
                }
                Update: {
                    id?: string
                    curso_id?: string | null
                    turno?: 'Manhã' | 'Tarde' | 'Noite' | 'EaD' | null
                    titulo?: string
                    criado_em?: string
                }
            }
            disciplinas: {
                Row: {
                    id: string
                    nome: string
                    ementa: string | null
                    criado_em: string
                }
                Insert: {
                    id?: string
                    nome: string
                    ementa?: string | null
                    criado_em?: string
                }
                Update: {
                    id?: string
                    nome?: string
                    ementa?: string | null
                    criado_em?: string
                }
            }
            grade_disciplinas: {
                Row: {
                    id: string
                    grade_id: string | null
                    disciplina_id: string | null
                    semestre: number | null
                }
                Insert: {
                    id?: string
                    grade_id?: string | null
                    disciplina_id?: string | null
                    semestre?: number | null
                }
                Update: {
                    id?: string
                    grade_id?: string | null
                    disciplina_id?: string | null
                    semestre?: number | null
                }
            }
            ofertas_disciplinas: {
                Row: {
                    id: string
                    grade_disciplina_id: string | null
                    professor_id: string | null
                    dia_semana: number | null
                    horario_inicio: string
                    horario_fim: string
                    criado_em: string
                }
                Insert: {
                    id?: string
                    grade_disciplina_id?: string | null
                    professor_id?: string | null
                    dia_semana?: number | null
                    horario_inicio: string
                    horario_fim: string
                    criado_em?: string
                }
                Update: {
                    id?: string
                    grade_disciplina_id?: string | null
                    professor_id?: string | null
                    dia_semana?: number | null
                    horario_inicio?: string
                    horario_fim?: string
                    criado_em?: string
                }
            }
            membros_admins: {
                Row: {
                    id: string
                    user_id: string
                    criado_em: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    criado_em?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    criado_em?: string
                }
            }
        }
    }
}
