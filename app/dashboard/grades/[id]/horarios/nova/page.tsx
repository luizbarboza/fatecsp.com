import { getGradeDisciplinas, getGradeById } from "@/app/dashboard/grades/actions"
import { getProfessores } from "@/app/dashboard/professores/actions"
import { notFound } from "next/navigation"
import { NovaOfertaForm } from "./nova-oferta-form"

export default async function NovaOfertaGradePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const grade = await getGradeById(id)

    if (!grade) {
        notFound()
    }

    const gradeDisciplinas = await getGradeDisciplinas(id)
    const professores = await getProfessores()

    return (
        <NovaOfertaForm
            gradeId={id}
            gradeTitulo={grade.titulo}
            gradeDisciplinas={gradeDisciplinas}
            professores={professores}
        />
    )
}
