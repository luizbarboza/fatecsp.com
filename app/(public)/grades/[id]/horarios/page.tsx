import { getPublicGradeById, getPublicOfertasByGradeId } from "@/app/actions"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const diasSemana = [
    { id: 2, nome: "Segunda-feira", curto: "Seg" },
    { id: 3, nome: "Terça-feira", curto: "Ter" },
    { id: 4, nome: "Quarta-feira", curto: "Qua" },
    { id: 5, nome: "Quinta-feira", curto: "Qui" },
    { id: 6, nome: "Sexta-feira", curto: "Sex" },
    { id: 7, nome: "Sábado", curto: "Sáb" }
]

const AULAS_BLOCOS = [
    { inicio: "07:40", fim: "08:30", turno: "Manhã" },
    { inicio: "08:30", fim: "09:20", turno: "Manhã" },
    { type: "intervalo", inicio: "09:20", fim: "09:25", turno: "Manhã" },
    { inicio: "09:25", fim: "10:15", turno: "Manhã" },
    { inicio: "10:15", fim: "11:05", turno: "Manhã" },
    { type: "intervalo", inicio: "11:05", fim: "11:10", turno: "Manhã" },
    { inicio: "11:10", fim: "12:00", turno: "Manhã" },
    { inicio: "12:00", fim: "12:50", turno: "Manhã" },

    { inicio: "12:50", fim: "13:40", turno: "Tarde" },
    { inicio: "13:40", fim: "14:30", turno: "Tarde" },
    { type: "intervalo", inicio: "14:30", fim: "14:35", turno: "Tarde" },
    { inicio: "14:35", fim: "15:25", turno: "Tarde" },
    { inicio: "15:25", fim: "16:15", turno: "Tarde" },
    { type: "intervalo", inicio: "16:15", fim: "16:20", turno: "Tarde" },
    { inicio: "16:20", fim: "17:10", turno: "Tarde" },
    { inicio: "17:10", fim: "18:00", turno: "Tarde" },

    { inicio: "19:00", fim: "19:50", turno: "Noite" },
    { inicio: "19:50", fim: "20:40", turno: "Noite" },
    { type: "intervalo", inicio: "20:40", fim: "20:45", turno: "Noite" },
    { inicio: "20:45", fim: "21:35", turno: "Noite" },
    { inicio: "21:35", fim: "22:25", turno: "Noite" }
]

const timeToMin = (t: string) => {
    const [h, m] = t.split(':').map(Number)
    return h * 60 + m
}

const intersectsBlock = (offerInicio: string, offerFim: string, blockInicio: string, blockFim: string) => {
    return timeToMin(offerInicio) < timeToMin(blockFim) && timeToMin(offerFim) > timeToMin(blockInicio)
}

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
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-muted/30 p-8 rounded-xl border sticky top-0 z-50 backdrop-blur-md shadow-md">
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

                        let hasManha = false
                        let hasTarde = false
                        let hasNoite = false

                        ofertasSemestre.forEach((o: any) => {
                            if (!o.horario_inicio) return
                            const h = parseInt(o.horario_inicio.split(':')[0])
                            if (h >= 7 && h < 13) hasManha = true
                            if (h >= 13 && h < 19) hasTarde = true
                            if (h >= 19) hasNoite = true
                        })

                        if (!hasManha && !hasTarde && !hasNoite) {
                            if (grade.turno === "Manhã") hasManha = true
                            else if (grade.turno === "Tarde" || grade.turno === "Vespertino") hasTarde = true
                            else if (grade.turno === "Noite") hasNoite = true
                            else hasManha = true
                        }

                        const blocosSemester = AULAS_BLOCOS.filter(b =>
                            (hasManha && b.turno === "Manhã") ||
                            (hasTarde && b.turno === "Tarde") ||
                            (hasNoite && b.turno === "Noite")
                        )

                        const grid = blocosSemester.map(bloco => {
                            const dias = {} as Record<number, any[]>
                            diasSemana.forEach(dia => {
                                dias[dia.id] = ofertasSemestre.filter((o: any) => {
                                    if (o.dia_semana !== dia.id || !o.horario_inicio || !o.horario_fim) return false
                                    if ('type' in bloco && bloco.type === 'intervalo') return false

                                    const hInicio = formatTime(o.horario_inicio)
                                    const hFim = formatTime(o.horario_fim)

                                    return intersectsBlock(hInicio, hFim, bloco.inicio, bloco.fim)
                                })
                            })
                            return { bloco, dias }
                        })

                        return (
                            <Card key={semestre} className="overflow-hidden">
                                <CardHeader className="bg-muted/50 border-b">
                                    <CardTitle>
                                        {semestre}º Semestre Ideal
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-0 overflow-x-auto">
                                    {blocosSemester.length === 0 ? (
                                        <div className="p-6 text-center text-muted-foreground">
                                            Nenhum turno definido ou blocos compatíveis.
                                        </div>
                                    ) : (
                                        <table className="w-full text-sm text-center border-collapse min-w-[800px]">
                                            <thead className="text-xs uppercase bg-muted/30">
                                                <tr>
                                                    <th className="px-4 py-4 border-b font-semibold w-24 border-r">Horário</th>
                                                    {diasSemana.map(dia => (
                                                        <th key={dia.id} className="px-6 py-4 border-b font-semibold border-r last:border-r-0 w-48">
                                                            {dia.nome}
                                                        </th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {grid.map((row, idx) => {
                                                    const isLast = idx === grid.length - 1

                                                    if ('type' in row.bloco && row.bloco.type === 'intervalo') {
                                                        return (
                                                            <tr key={idx} className={`bg-muted/30 ${isLast ? "" : "border-b"}`}>
                                                                <td className="px-2 py-1 font-medium whitespace-nowrap border-r align-middle text-center" colSpan={diasSemana.length + 1}>
                                                                    <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                                                                        <Clock className="h-3 w-3" />
                                                                        <span>{row.bloco.inicio} - {row.bloco.fim} (Intervalo)</span>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        )
                                                    }

                                                    return (
                                                        <tr key={idx} className={isLast ? "" : "border-b"}>
                                                            <td className="px-2 py-2 font-medium whitespace-nowrap bg-muted/10 border-r align-middle">
                                                                <div className="flex flex-col items-center gap-1">
                                                                    <span className="text-xs text-muted-foreground font-normal">{row.bloco.inicio}</span>
                                                                    <span className="text-[10px] text-muted-foreground/30 font-normal leading-none">-</span>
                                                                    <span className="text-xs text-muted-foreground font-normal">{row.bloco.fim}</span>
                                                                </div>
                                                            </td>
                                                            {diasSemana.map(dia => {
                                                                const ofertasCela = row.dias[dia.id]

                                                                return (
                                                                    <td key={dia.id} className="px-4 py-3 align-middle border-r border-b last:border-r-0 bg-background hover:bg-muted/5 transition-colors">
                                                                        {ofertasCela.length > 0 ? (
                                                                            <div className="flex flex-col gap-2 h-full justify-center">
                                                                                {ofertasCela.map((oferta: any) => (
                                                                                    <div key={oferta.id} className="p-2 rounded-md bg-primary/5 border border-primary/20 text-xs text-left">
                                                                                        <div className="font-semibold text-primary mb-1">
                                                                                            {/* @ts-ignore */}
                                                                                            {oferta.grade_disciplinas?.disciplinas?.codigo ? <span className="font-mono text-[10px] block opacity-70 mb-0.5">{oferta.grade_disciplinas.disciplinas.codigo}</span> : null}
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
                                                                            <div className="h-full w-full min-h-[50px] flex items-center justify-center">
                                                                                <span className="text-muted-foreground/20 text-xs">-</span>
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
