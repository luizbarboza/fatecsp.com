import { getOfertaById, updateOferta } from "../actions"
import { getTodasGradeDisciplinas } from "@/app/dashboard/grades/actions"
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
import { notFound } from "next/navigation"

export default async function EditarOfertaPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const oferta = await getOfertaById(id)
    const gradeDisciplinas = await getTodasGradeDisciplinas()
    const professores = await getProfessores()

    if (!oferta) {
        notFound()
    }

    const updateOfertaWithId = async (formData: FormData) => {
        "use server"
        await updateOferta(id, formData)
    }

    let defaultDiaSemana = oferta.dia_semana ? oferta.dia_semana.toString() : ""
    if (!["1", "2", "3", "4", "5", "6", "7"].includes(defaultDiaSemana)) {
        defaultDiaSemana = ""
    }

    return (
        <div className="flex flex-col gap-6 p-8 max-w-2xl mx-auto w-full">
            <div className="flex items-center gap-4">
                <Link href="/dashboard/ofertas">
                    <Button variant="outline" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Editar Oferta</h1>
                    <p className="text-muted-foreground">
                        Altere as informações da oferta de disciplina.
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Dados da Oferta</CardTitle>
                    <CardDescription>
                        Edite a turma, professor e os horários da oferta.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={updateOfertaWithId} className="flex flex-col gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="grade_disciplina_id">Disciplina (Grade)</Label>
                            <Select name="grade_disciplina_id" defaultValue={oferta.grade_disciplina_id || "null"}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione uma disciplina na matriz..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="null">Nenhuma disciplina</SelectItem>
                                    {gradeDisciplinas.map((gd) => (
                                        <SelectItem key={gd.id} value={gd.id}>
                                            {/* @ts-ignore */}
                                            {gd.disciplinas?.nome} - {gd.grades_curriculares?.titulo} {gd.semestre ? `(${gd.semestre}º Sem)` : ''}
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
                                    <SelectItem value="null">Nenhum professor</SelectItem>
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

                        <div className="flex justify-end gap-2 mt-4">
                            <Link href="/dashboard/ofertas">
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
