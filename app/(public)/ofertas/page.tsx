import { getPublicOfertas } from "@/app/actions"
import { SearchInput } from "@/components/search-input"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { BookOpen, MapPin, Clock, CalendarDays, User } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const diasSemana: Record<number, string> = {
    1: "Domingo",
    2: "Segunda",
    3: "Terça",
    4: "Quarta",
    5: "Quinta",
    6: "Sexta",
    7: "Sábado"
}

export default async function PublicHome({
    searchParams,
}: {
    searchParams: Promise<{ q?: string, disciplina_id?: string }>
}) {
    const { q, disciplina_id } = await searchParams
    const ofertas = await getPublicOfertas(q, disciplina_id)

    return (
        <div className="container mx-auto py-8 px-4 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-muted/30 p-8 rounded-xl border">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Quadro de Horários</h1>
                    <p className="text-muted-foreground text-lg mb-2">
                        Encontre disciplinas, turmas e horários ofertados neste semestre.
                    </p>
                    {disciplina_id && (
                        <div className="text-sm text-primary flex items-center gap-2">
                            <span>Filtrando por disciplina selecionada.</span>
                            <Link href="/ofertas" className="underline hover:text-primary/80">Limpar filtro</Link>
                        </div>
                    )}
                </div>
                <div className="w-full md:w-auto mt-4 md:mt-0">
                    <SearchInput />
                </div>
            </div>

            {ofertas.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-12 text-center border rounded-xl border-dashed bg-muted/10">
                    <BookOpen className="h-12 w-12 text-muted-foreground mb-4 opacity-20" />
                    <h2 className="text-xl font-semibold">Nenhuma oferta encontrada</h2>
                    <p className="text-muted-foreground mt-2 max-w-sm">
                        Tente ajustar os termos da sua busca. Você pode pesquisar por nomes de disciplinas, cursos ou professores.
                    </p>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {ofertas.map((oferta) => {
                        // @ts-ignore
                        const disciplinaNome = oferta.grade_disciplinas?.disciplinas?.nome || "Disciplina Sem Nome"
                        // @ts-ignore
                        const cursoNome = oferta.grade_disciplinas?.grades_curriculares?.cursos?.nome || "Curso Não Informado"
                        // @ts-ignore
                        const gradeTitulo = oferta.grade_disciplinas?.grades_curriculares?.titulo || ""
                        // @ts-ignore
                        const semestreNum = oferta.grade_disciplinas?.semestre
                        const turnoStr = gradeTitulo.includes('-') ? gradeTitulo.split('-')[1]?.trim() : gradeTitulo
                        // @ts-ignore
                        const professorNome = oferta.professores?.nome || "A Definir"

                        return (
                            <Card key={oferta.id} className="overflow-hidden hover:shadow-md transition-shadow">
                                <div className="h-2 bg-primary w-full" />
                                <CardHeader className="pb-4">
                                    <div className="flex justify-between items-start mb-2 gap-2">
                                        <Badge variant="outline" className="bg-primary/5 hover:bg-primary/10 transition-colors">
                                            {cursoNome}
                                        </Badge>
                                        <div className="flex gap-1">
                                            {turnoStr && (
                                                <Badge variant="secondary">{turnoStr}</Badge>
                                            )}
                                            {semestreNum && (
                                                <Badge variant="secondary" className="bg-muted text-muted-foreground">{semestreNum}º Sem</Badge>
                                            )}
                                        </div>
                                    </div>
                                    <CardTitle className="text-xl line-clamp-2">
                                        {oferta.grade_disciplinas?.disciplinas?.codigo ? <Badge variant="outline" className="mr-2 font-mono text-sm">{oferta.grade_disciplinas.disciplinas.codigo}</Badge> : null}
                                        {disciplinaNome}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="grid gap-4 text-sm">

                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <User className="h-4 w-4 shrink-0 text-foreground/70" />
                                        <span className="truncate">{professorNome}</span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 p-3 bg-muted/40 rounded-lg mt-2">
                                        <div className="flex items-center gap-2">
                                            <CalendarDays className="h-4 w-4 shrink-0 text-primary/70" />
                                            <span className="font-medium">
                                                {oferta.dia_semana ? diasSemana[oferta.dia_semana] : "-"}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <Clock className="h-4 w-4 shrink-0 text-primary/70" />
                                            <span className="font-medium">
                                                {oferta.horario_inicio.slice(0, 5)} às {oferta.horario_fim.slice(0, 5)}
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
