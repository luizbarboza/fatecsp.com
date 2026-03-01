import { getOfertaById, updateOferta } from "@/app/dashboard/ofertas/actions"
import { getGradeDisciplinas, getGradeById } from "@/app/dashboard/grades/actions"
import { getProfessores } from "@/app/dashboard/professores/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { notFound, redirect } from "next/navigation"

export default async function EditarOfertaGradePage({
    params,
}: {
    params: Promise<{ id: string, oferta_id: string }>
}) {
    const { id, oferta_id } = await params

    const grade = await getGradeById(id)
    if (!grade) {
        notFound()
    }

    const oferta = await getOfertaById(oferta_id)
    if (!oferta) {
        notFound()
    }

    const gradeDisciplinas = await getGradeDisciplinas(id)
    const professores = await getProfessores()

    let defaultDiaSemana = oferta.dia_semana ? oferta.dia_semana.toString() : ""
    if (!["1", "2", "3", "4", "5", "6", "7"].includes(defaultDiaSemana)) {
        defaultDiaSemana = ""
    }

    return (
        <div className="flex flex-col gap-6 max-w-2xl mx-auto w-full">
            <div className="flex items-center gap-4">
                <Link href={`/dashboard/grades/${id}/horarios`}>
                    <Button variant="outline" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Editar Horário</h1>
                    <p className="text-muted-foreground">
                        Grade: {grade.titulo}
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Dados do Horário</CardTitle>
                    <CardDescription>
                        Edite a turma, professor e os horários nesta grade.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={async (formData) => {
                        "use server"
                        await updateOferta(oferta_id, formData)
                    }} className="flex flex-col gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="grade_disciplina_id">Disciplina da Grade</Label>
                            <Select name="grade_disciplina_id" defaultValue={oferta.grade_disciplina_id || "null"}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione uma disciplina cadastrada nesta grade..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="null">Nenhuma disciplina</SelectItem>
                                    {gradeDisciplinas.map((gd) => (
                                        <SelectItem key={gd.id} value={gd.id}>
                                            {/* @ts-ignore */}
                                            {gd.disciplinas?.nome} {gd.semestre ? `(${gd.semestre}º Sem)` : ''}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="professor_id">Professor</Label>
                            <Select name="professor_id" defaultValue={oferta.professor_id || "null"}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione um professor..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="null">A Definir (Nenhum professor)</SelectItem>
                                    {professores.map((p) => (
                                        <SelectItem key={p.id} value={p.id}>{p.nome}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="dia_semana">Dia da Semana</Label>
                            <Select name="dia_semana" defaultValue={defaultDiaSemana} required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">Domingo</SelectItem>
                                    <SelectItem value="2">Segunda-feira</SelectItem>
                                    <SelectItem value="3">Terça-feira</SelectItem>
                                    <SelectItem value="4">Quarta-feira</SelectItem>
                                    <SelectItem value="5">Quinta-feira</SelectItem>
                                    <SelectItem value="6">Sexta-feira</SelectItem>
                                    <SelectItem value="7">Sábado</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="horario_inicio">Horário de Início</Label>
                                <Input
                                    id="horario_inicio"
                                    name="horario_inicio"
                                    type="time"
                                    defaultValue={oferta.horario_inicio}
                                    required
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="horario_fim">Horário de Término</Label>
                                <Input
                                    id="horario_fim"
                                    name="horario_fim"
                                    type="time"
                                    defaultValue={oferta.horario_fim}
                                    required
                                />
                            </div>
                        </div>

                        <input type="hidden" name="return_url" value={`/dashboard/grades/${id}/horarios`} />

                        <div className="flex justify-end gap-2 mt-4">
                            <Link href={`/dashboard/grades/${id}/horarios`}>
                                <Button variant="outline" type="button">
                                    Cancelar
                                </Button>
                            </Link>
                            <Button type="submit">Salvar Alterações</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
