import { getOfertas, deleteOferta } from "./actions"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Plus, Pencil, Trash2 } from "lucide-react"

const diasSemana: Record<number, string> = {
    1: "Domingo",
    2: "Segunda",
    3: "Terça",
    4: "Quarta",
    5: "Quinta",
    6: "Sexta",
    7: "Sábado"
}

export default async function OfertasPage() {
    const ofertas = await getOfertas()

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Ofertas de Disciplinas</h1>
                    <p className="text-muted-foreground">
                        Gerencie as turmas e horários das disciplinas ofertadas.
                    </p>
                </div>
                <Link href="/dashboard/ofertas/nova">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Nova Oferta
                    </Button>
                </Link>
            </div>

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Disciplina</TableHead>
                            <TableHead>Grade</TableHead>
                            <TableHead>Professor</TableHead>
                            <TableHead>Dia</TableHead>
                            <TableHead>Horário</TableHead>
                            <TableHead className="text-right">Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {ofertas.map((oferta) => (
                            <TableRow key={oferta.id}>
                                <TableCell className="font-medium">
                                    {/* @ts-ignore */}
                                    {oferta.grade_disciplinas?.disciplinas?.nome || "Sem disciplina"}
                                </TableCell>
                                <TableCell>
                                    {/* @ts-ignore */}
                                    {oferta.grade_disciplinas?.grades_curriculares?.titulo || "-"}
                                    {/* @ts-ignore */}
                                    {oferta.grade_disciplinas?.semestre ? ` (${oferta.grade_disciplinas.semestre}º Sem)` : ""}
                                </TableCell>
                                <TableCell>
                                    {/* @ts-ignore */}
                                    {oferta.professores?.nome || "Sem professor"}
                                </TableCell>
                                <TableCell>
                                    {oferta.dia_semana ? diasSemana[oferta.dia_semana] : "-"}
                                </TableCell>
                                <TableCell>
                                    {oferta.horario_inicio.slice(0, 5)} - {oferta.horario_fim.slice(0, 5)}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-2">
                                        <Link href={`/dashboard/ofertas/${oferta.id}`}>
                                            <Button variant="outline" size="icon">
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                        <form action={async () => {
                                            "use server"
                                            await deleteOferta(oferta.id)
                                        }}>
                                            <Button variant="destructive" size="icon" type="submit">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </form>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                        {ofertas.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center text-muted-foreground">
                                    Nenhuma oferta encontrada.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
