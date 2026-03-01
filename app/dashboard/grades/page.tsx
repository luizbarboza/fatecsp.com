import { getGrades, deleteGrade } from "./actions"
import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Plus, Pencil, Trash2, Clock } from "lucide-react"
import Link from "next/link"

export default async function GradesPage() {
    const grades = await getGrades()

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Grades Curriculares</h1>
                    <p className="text-muted-foreground">
                        Gerencie as matrizes de cursos ofertados (ex: ADS Diurno, ADS Noturno).
                    </p>
                </div>
                <Link href="/dashboard/grades/nova">
                    <Button className="gap-2">
                        <Plus className="h-4 w-4" />
                        Nova Grade
                    </Button>
                </Link>
            </div>

            <div className="rounded-md border bg-card">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Título</TableHead>
                            <TableHead>Curso</TableHead>
                            <TableHead>Turno</TableHead>
                            <TableHead className="text-right">Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {grades.map((grade) => (
                            <TableRow key={grade.id}>
                                <TableCell className="font-medium">{grade.titulo}</TableCell>
                                <TableCell className="text-muted-foreground">
                                    {/* @ts-ignore */}
                                    {grade.cursos?.nome || "Sem curso vinculado"}
                                </TableCell>
                                <TableCell>
                                    {grade.turno || "-"}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-2">
                                        <Link href={`/dashboard/grades/${grade.id}/horarios`}>
                                            <Button variant="ghost" size="icon" title="Gerenciar Horários">
                                                <Clock className="h-4 w-4 text-primary" />
                                            </Button>
                                        </Link>
                                        <Link href={`/dashboard/grades/${grade.id}`}>
                                            <Button variant="ghost" size="icon" title="Editar Grade">
                                                <Pencil className="h-4 w-4 text-muted-foreground" />
                                            </Button>
                                        </Link>
                                        <form action={async () => {
                                            "use server";
                                            await deleteGrade(grade.id);
                                        }}>
                                            <Button variant="ghost" size="icon" type="submit" title="Excluir" className="hover:text-destructive">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </form>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                        {grades.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center text-muted-foreground">
                                    Nenhuma grade curricular encontrada.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
