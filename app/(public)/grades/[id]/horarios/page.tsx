import { getPublicGradeById, getPublicOfertasByGradeId } from "@/app/actions"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const diasSemana = [
    { id: 1, nome: "Segunda-feira", curto: "Seg" },
    { id: 2, nome: "Terça-feira", curto: "Ter" },
    { id: 3, nome: "Quarta-feira", curto: "Qua" },
    { id: 4, nome: "Quinta-feira", curto: "Qui" },
    { id: 5, nome: "Sexta-feira", curto: "Sex" },
    { id: 6, nome: "Sábado", curto: "Sáb" }
]

export default async function GradeHorariosPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const grade = await getPublicGradeById(id)

    if (!grade) {
        notFound()
    }

    const ofertas = await getPublicOfertasByGradeId(id)

    // Agrupar por semestre
    const ofertasPorSemestre = ofertas.reduce((acc, oferta) => {
        const semestre = oferta.grade_disciplinas?.semestre || 0
        if (!acc[semestre]) acc[semestre] = []
        acc[semestre].push(oferta)
        return acc
    }, {} as Record<number, any[]>)

    const semestres = Object.keys(ofertasPorSemestre).map(Number).sort((a, b) => a - b)

    // Função para extrair apenas a hora e o minuto de HH:MM:SS
    const formatTime = (time: string) => {
        if (!time) return ""
        const [h, m] = time.split(':')
        return `${h}:${m}`
    }

    return (
        <div className="container mx-auto py-8 px-4 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-muted/30 p-8 rounded-xl border">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Link href="/grades">
                            <Button variant="outline" size="icon" className="h-8 w-8">
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                        </Link>
                        {/* @ts-ignore */}
                        <Badge variant="outline" className="bg-primary/5">{grade.cursos?.nome || "Sem Curso"}</Badge>
                        {grade.turno && <Badge variant="secondary">{grade.turno}</Badge>}
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Horários da Grade: {grade.titulo}</h1>
                    <p className="text-muted-foreground">
                        Confira os horários das disciplinas ofertadas para esta matriz curricular.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Link href={`/grades/${grade.id}`}>
                        <Button variant="outline">
                            Ver Disciplinas
                        </Button>
                    </Link>
                </div>
            </div>

            {semestres.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-12 text-center border rounded-xl border-dashed bg-muted/10">
                    <Clock className="h-12 w-12 text-muted-foreground mb-4 opacity-20" />
                    <h2 className="text-xl font-semibold">Nenhum horário cadastrado</h2>
                    <p className="text-muted-foreground mt-2">Ainda não há ofertas de disciplinas em nossa base para esta grade.</p>
                </div>
            ) : (
                <div className="flex flex-col gap-8">
                    {semestres.map(semestre => {
                        const ofertasSemestre = ofertasPorSemestre[semestre]

                        // Extrair horários únicos (início e fim combinados) para determinar as linhas
                        const horariosSet = new Set<string>()
                        ofertasSemestre.forEach((o: any) => {
                            if (o.horario_inicio && o.horario_fim) {
                                horariosSet.add(`${formatTime(o.horario_inicio)} - ${formatTime(o.horario_fim)}`)
                            }
                        })

                        // Ordenar os horários pelas horas de início
                        const horariosLinhas = Array.from(horariosSet).sort()

                        return (
                            <Card key={semestre} className="overflow-hidden">
                                <CardHeader className="bg-muted/50 border-b">
                                    <CardTitle>
                                        {semestre}º Semestre Ideal
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-0 overflow-x-auto">
                                    {horariosLinhas.length === 0 ? (
                                        <div className="p-6 text-center text-muted-foreground">
                                            Horários não definidos para as disciplinas deste semestre.
                                        </div>
                                    ) : (
                                        <table className="w-full text-sm text-left border-collapse min-w-[800px]">
                                            <thead className="text-xs uppercase bg-muted/30">
                                                <tr>
                                                    <th className="px-6 py-4 border-b font-semibold w-40">Horário</th>
                                                    {diasSemana.map(dia => (
                                                        <th key={dia.id} className="px-6 py-4 border-b font-semibold text-center w-48">
                                                            {dia.nome}
                                                        </th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {horariosLinhas.map((horarioStr, idx) => {
                                                    const isLast = idx === horariosLinhas.length - 1
                                                    return (
                                                        <tr key={horarioStr} className={isLast ? "" : "border-b"}>
                                                            <td className="px-6 py-4 font-medium whitespace-nowrap bg-muted/10 border-r">
                                                                <div className="flex items-center gap-2">
                                                                    <Clock className="w-4 h-4 text-muted-foreground" />
                                                                    {horarioStr}
                                                                </div>
                                                            </td>
                                                            {diasSemana.map(dia => {
                                                                // Encontrar todas as disciplinas para este dia e horário no semestre
                                                                const ofertasCela = ofertasSemestre.filter((o: any) =>
                                                                    o.dia_semana === dia.id &&
                                                                    o.horario_inicio && o.horario_fim &&
                                                                    `${formatTime(o.horario_inicio)} - ${formatTime(o.horario_fim)}` === horarioStr
                                                                )

                                                                return (
                                                                    <td key={dia.id} className="px-4 py-3 align-top border-r last:border-r-0">
                                                                        {ofertasCela.length > 0 ? (
                                                                            <div className="flex flex-col gap-2">
                                                                                {ofertasCela.map((oferta: any) => (
                                                                                    <div key={oferta.id} className="p-2 rounded-md bg-primary/5 border border-primary/20 text-xs">
                                                                                        <div className="font-semibold text-primary mb-1">
                                                                                            {/* @ts-ignore */}
                                                                                            {oferta.grade_disciplinas?.disciplinas?.nome}
                                                                                        </div>
                                                                                        {/* @ts-ignore */}
                                                                                        {oferta.professores?.nome && (
                                                                                            <div className="text-muted-foreground truncate" title={oferta.professores.nome}>
                                                                                                {/* @ts-ignore */}
                                                                                                {oferta.professores.nome}
                                                                                            </div>
                                                                                        )}
                                                                                    </div>
                                                                                ))}
                                                                            </div>
                                                                        ) : (
                                                                            <div className="h-full w-full min-h-[60px] rounded-md bg-muted/5 flex items-center justify-center">
                                                                                <span className="text-muted-foreground/30 text-xs">-</span>
                                                                            </div>
                                                                        )}
                                                                    </td>
                                                                )
                                                            })}
                                                        </tr>
                                                    )
                                                })}
                                            </tbody>
                                        </table>
                                    )}
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
