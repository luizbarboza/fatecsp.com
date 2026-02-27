import { getCursos, deleteCurso } from "./actions"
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

export default async function CursosPage() {
    const cursos = await getCursos()

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Cursos</h1>
                    <p className="text-muted-foreground">
                        Gerencie os cursos da instituição.
                    </p>
                </div>
                <Link href="/dashboard/cursos/novo">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Novo Curso
                    </Button>
                </Link>
            </div>

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Nome</TableHead>
                            <TableHead>Descrição</TableHead>
                            <TableHead>Data de Criação</TableHead>
                            <TableHead className="text-right">Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cursos.map((curso) => (
                            <TableRow key={curso.id}>
                                <TableCell className="font-medium">{curso.nome}</TableCell>
                                <TableCell className="max-w-md truncate text-muted-foreground">
                                    {curso.descricao || "Sem descrição"}
                                </TableCell>
                                <TableCell>
                                    {new Date(curso.criado_em).toLocaleDateString("pt-BR")}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-2">
                                        <Link href={`/dashboard/cursos/${curso.id}`}>
                                            <Button variant="outline" size="icon">
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                        <form action={async () => {
                                            "use server"
                                            await deleteCurso(curso.id)
                                        }}>
                                            <Button variant="destructive" size="icon" type="submit">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </form>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                        {cursos.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center text-muted-foreground">
                                    Nenhum curso encontrado.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
