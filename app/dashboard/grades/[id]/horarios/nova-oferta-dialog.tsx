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
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Plus } from "lucide-react"

interface NovaOfertaDialogProps {
    gradeId: string;
    gradeTitulo: string;
    gradeDisciplinas: any[];
    professores: any[];
}

export function NovaOfertaDialog({ gradeId, gradeTitulo, gradeDisciplinas, professores }: NovaOfertaDialogProps) {
    const [open, setOpen] = useState(false)
    const [selectedSemestre, setSelectedSemestre] = useState<string>("all")

    const handleSemestreChange = (value: string) => {
        setSelectedSemestre(value)
    }

    const semestresUnicos = Array.from(new Set(gradeDisciplinas.map(gd => gd.semestre || 0))).sort((a, b) => a - b)

    const disciplinasFiltradas = selectedSemestre === "all"
        ? gradeDisciplinas
        : gradeDisciplinas.filter(gd => gd.semestre === Number(selectedSemestre))

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Nova Oferta
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Nova Oferta: {gradeTitulo}</DialogTitle>
                    <DialogDescription>
                        Configure a disciplina, professor e os horários na grade.
                    </DialogDescription>
                </DialogHeader>
                <form action={async (formData) => {
                    await createOferta(formData)
                    setOpen(false) // Fechar dialog no sucesso indiretamente
                }} className="flex flex-col gap-4">
                    <div className="grid gap-2 mb-2">
                        <Label htmlFor="semestre_filtro">Filtrar por Semestre (Opcional)</Label>
                        <Select onValueChange={handleSemestreChange} value={selectedSemestre}>
                            <SelectTrigger>
                                <SelectValue placeholder="Semestre..." />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Ver todas as disciplinas</SelectItem>
                                {semestresUnicos.map((semestre) => (
                                    <SelectItem key={`sem-${semestre}`} value={semestre.toString()}>
                                        {semestre}º Semestre
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="grade_disciplina_id">Disciplina</Label>
                        <Select name="grade_disciplina_id" required>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione..." />
                            </SelectTrigger>
                            <SelectContent>
                                {disciplinasFiltradas.length === 0 ? (
                                    <SelectItem value="null" disabled>Nenhuma disciplina encontrada</SelectItem>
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
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="professor_id">Professor</Label>
                        <Select name="professor_id">
                            <SelectTrigger>
                                <SelectValue placeholder="Nenhum (Opcional)" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="null">A Definir</SelectItem>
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
                            <Label htmlFor="horario_inicio">Início</Label>
                            <Input
                                id="horario_inicio"
                                name="horario_inicio"
                                type="time"
                                required
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="horario_fim">Término</Label>
                            <Input
                                id="horario_fim"
                                name="horario_fim"
                                type="time"
                                required
                            />
                        </div>
                    </div>

                    <input type="hidden" name="return_url" value={`/dashboard/grades/${gradeId}/horarios`} />

                    <div className="flex justify-end gap-2 mt-4">
                        <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={gradeDisciplinas.length === 0}>
                            Salvar
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
