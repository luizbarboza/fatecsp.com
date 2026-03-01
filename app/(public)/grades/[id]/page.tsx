import { getPublicGradeById } from "@/app/actions"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, BookOpen } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default async function GradeDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const gradeData = await getPublicGradeById(id)

    if (!gradeData) {
        notFound()
    }

    // Agrupar disciplinas por semestre
    // @ts-ignore
    const disciplinasPorSemestre = gradeData.grade_disciplinas.reduce((acc: any, gd: any) => {
        const semestre = gd.semestre || 0 // 0 = Sem semestre definido
        if (!acc[semestre]) {
            acc[semestre] = []
        }
        acc[semestre].push(gd)
        return acc
    }, {} as Record<number, any[]>)

    const semestresOrdenados = Object.keys(disciplinasPorSemestre)
        .map(Number)
        .sort((a, b) => a - b)

    return (
        <div className="container mx-auto py-8 px-4 flex flex-col gap-8 max-w-5xl">
            <div className="flex items-center gap-4">
                <Link href="/grades">
                    <Button variant="outline" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{gradeData.titulo}</h1>
                    <div className="flex gap-2 mt-2">
                        {/* @ts-ignore */}
                        <Badge variant="secondary">{gradeData.cursos?.nome}</Badge>
                        {gradeData.turno && <Badge variant="outline">{gradeData.turno}</Badge>}
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-8">
                {semestresOrdenados.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground border rounded-lg bg-muted/20">
                        Nenhuma disciplina vinculada a esta grade curricular.
                    </div>
                ) : (
                    semestresOrdenados.map((semestre) => (
                        <div key={semestre} className="border rounded-xl overflow-hidden shadow-sm">
                            <div className="bg-muted px-6 py-4 border-b flex items-center justify-between">
                                <h2 className="text-xl font-semibold">
                                    {semestre === 0 ? "Disciplinas Optativas / Sem Semestre" : `${semestre}º Semestre`}
                                </h2>
                                <Badge variant="secondary" className="font-normal">
                                    {disciplinasPorSemestre[semestre].length} disciplina(s)
                                </Badge>
                            </div>
                            <div className="p-0">
                                <div className="divide-y relative">
                                    {disciplinasPorSemestre[semestre].map((gd: any) => (
                                        <div key={gd.id} className="p-6 hover:bg-muted/30 transition-colors flex flex-col md:flex-row gap-4 items-start md:items-center">
                                            <div className="flex-shrink-0 bg-primary/10 p-3 rounded-lg">
                                                <BookOpen className="h-6 w-6 text-primary" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-lg flex items-center gap-2">
                                                    {gd.disciplinas?.codigo ? <Badge variant="outline" className="font-mono text-sm">{gd.disciplinas.codigo}</Badge> : null}
                                                    {gd.disciplinas?.nome}
                                                </h3>
                                                {gd.disciplinas?.ementa && (
                                                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                                        {gd.disciplinas.ementa}
                                                    </p>
                                                )}
                                            </div>
                                            <Link href={`/ofertas?q=${encodeURIComponent(gd.disciplinas?.nome || '')}`}>
                                                <Button variant="outline" size="sm">
                                                    Ver Horários
                                                </Button>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
