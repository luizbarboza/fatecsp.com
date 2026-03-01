"use client"

import { useState } from "react"
import { createOferta } from "@/app/dashboard/ofertas/actions"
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

interface NovaOfertaFormProps {
    gradeId: string;
    gradeTitulo: string;
    gradeDisciplinas: any[];
    professores: any[];
}

export function NovaOfertaForm({ gradeId, gradeTitulo, gradeDisciplinas, professores }: NovaOfertaFormProps) {
    const [selectedSemestre, setSelectedSemestre] = useState<string>("all")

    const handleSemestreChange = (value: string) => {
        setSelectedSemestre(value)
    }

    const semestresUnicos = Array.from(new Set(gradeDisciplinas.map(gd => gd.semestre || 0))).sort((a, b) => a - b)

    const disciplinasFiltradas = selectedSemestre === "all"
        ? gradeDisciplinas
        : gradeDisciplinas.filter(gd => gd.semestre === Number(selectedSemestre))

    return (
        <div className="flex flex-col gap-6 max-w-2xl mx-auto w-full">
            <div className="flex items-center gap-4">
                <Link href={`/dashboard/grades/${gradeId}/horarios`}>
                    <Button variant="outline" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Nova Oferta de Disciplina</h1>
                    <p className="text-muted-foreground">
                        Adicionando à grade: {gradeTitulo}
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Dados do Horário</CardTitle>
                    <CardDescription>
                        Configure a disciplina, professor e os horários na grade selecionada.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={async (formData) => {
                        await createOferta(formData)
                    }} className="flex flex-col gap-4">
                        <div className="grid gap-2 mb-2 p-4 border rounded-md bg-secondary/10">
                            <Label htmlFor="semestre_filtro">Filtrar por Semestre (Opcional)</Label>
                            <Select onValueChange={handleSemestreChange} value={selectedSemestre}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione um semestre para filtrar as disciplinas..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Ver todas as disciplinas da grade</SelectItem>
                                    {semestresUnicos.map((semestre) => (
                                        <SelectItem key={`sem-${semestre}`} value={semestre.toString()}>
                                            {semestre}º Semestre
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="grade_disciplina_id">Disciplina da Grade</Label>
                            <Select name="grade_disciplina_id" required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione uma disciplina..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {disciplinasFiltradas.length === 0 ? (
                                        <SelectItem value="null" disabled>Nenhuma disciplina encontrada neste filtro</SelectItem>
                                    ) : (
                                        disciplinasFiltradas.map((gd) => (
                                            <SelectItem key={gd.id} value={gd.id}>
                                                {/* @ts-ignore */}
                                                {gd.disciplinas?.codigo ? `${gd.disciplinas.codigo} - ` : ''}
                                                {/* @ts-ignore */}
                                                {gd.disciplinas?.nome} {gd.semestre ? `(${gd.semestre}º Sem)` : ''}
                                            </SelectItem>
                                        ))
                                    )}
                                </SelectContent>
                            </Select>
                            {gradeDisciplinas.length === 0 && (
                                <p className="text-sm text-destructive mt-1">
                                    Esta grade ainda não possui disciplinas. Adicione na edição de grade antes de criar uma oferta.
                                </p>
                            )}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="professor_id">Professor</Label>
                            <Select name="professor_id">
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione um professor (opcional)..." />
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
                            <Select name="dia_semana" required>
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
                                    required
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="horario_fim">Horário de Término</Label>
                                <Input
                                    id="horario_fim"
                                    name="horario_fim"
                                    type="time"
                                    required
                                />
                            </div>
                        </div>

                        {/* Passando o retorno customizado */}
                        <input type="hidden" name="return_url" value={`/dashboard/grades/${gradeId}/horarios`} />

                        <div className="flex justify-end gap-2 mt-4">
                            <Link href={`/dashboard/grades/${gradeId}/horarios`}>
                                <Button variant="outline" type="button">
                                    Cancelar
                                </Button>
                            </Link>
                            <Button type="submit" disabled={gradeDisciplinas.length === 0}>
                                Adicionar à Grade
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
