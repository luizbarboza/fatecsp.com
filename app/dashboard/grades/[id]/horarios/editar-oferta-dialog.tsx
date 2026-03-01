"use client"

import { useState } from "react"
import { updateOferta } from "@/app/dashboard/ofertas/actions"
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

interface EditarOfertaDialogProps {
    children: React.ReactNode;
    gradeId: string;
    oferta: any;
    gradeDisciplinas: any[];
    professores: any[];
}

export function EditarOfertaDialog({ children, gradeId, oferta, gradeDisciplinas, professores }: EditarOfertaDialogProps) {
    const [open, setOpen] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    let defaultDiaSemana = oferta.dia_semana ? oferta.dia_semana.toString() : ""
    if (!["1", "2", "3", "4", "5", "6", "7"].includes(defaultDiaSemana)) {
        defaultDiaSemana = ""
    }

    async function handleSubmit(formData: FormData) {
        setIsLoading(true)
        try {
            await updateOferta(oferta.id, formData)
            setOpen(false)
        } catch (error) {
            console.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Editar Horário</DialogTitle>
                    <DialogDescription>
                        Edite a turma, professor e os horários nesta grade.
                    </DialogDescription>
                </DialogHeader>
                <form action={handleSubmit} className="flex flex-col gap-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="grade_disciplina_id">Disciplina da Grade</Label>
                        <Select name="grade_disciplina_id" defaultValue={oferta.grade_disciplina_id || "null"}>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione uma disciplina..." />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="null">Nenhuma disciplina</SelectItem>
                                {gradeDisciplinas.map((gd) => (
                                    <SelectItem key={gd.id} value={gd.id}>
                                        {/* @ts-ignore */}
                                        {gd.disciplinas?.codigo ? `${gd.disciplinas.codigo} - ` : ''}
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

                    <input type="hidden" name="return_url" value={`/dashboard/grades/${gradeId}/horarios`} />

                    <div className="flex justify-end gap-2 pt-4">
                        <Button variant="outline" type="button" onClick={() => setOpen(false)} disabled={isLoading}>
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? "Salvando..." : "Salvar Alterações"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
