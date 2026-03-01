import { getGradeById, updateGrade, getGradeDisciplinas, addDisciplinaToGrade, removeDisciplinaFromGrade } from "../actions"
import { getCursos } from "@/app/dashboard/cursos/actions"
import { getDisciplinas } from "@/app/dashboard/disciplinas/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import Link from "next/link"
import { ArrowLeft, Plus, Trash2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { notFound } from "next/navigation"

export default async function EditarGradePage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const grade = await getGradeById(id)
    const cursos = await getCursos()
    const disciplinasCadastradas = await getDisciplinas()
    const gradeDisciplinas = await getGradeDisciplinas(id)

    if (!grade) {
        notFound()
    }

    const updateGradeWithId = async (formData: FormData) => {
        "use server"
        await updateGrade(id, formData)
    }
    return (
        <div className="flex flex-col gap-6 max-w-2xl mx-auto w-full">
            <div className="flex items-center gap-4">
                <Link href="/dashboard/grades">
                    <Button variant="outline" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Editar Grade</h1>
                    <p className="text-muted-foreground">
                        Altere as informações desta grade.
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Dados da Grade</CardTitle>
                    <CardDescription>
                        Edite as informações abaixo.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {/* @ts-ignore */}
                    <form action={updateGradeWithId} className="flex flex-col gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="titulo">Título da Grade</Label>
                            <Input
                                id="titulo"
                                name="titulo"
                                defaultValue={grade.titulo}
                                placeholder="Ex: ADS - Diurno"
                                required
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="curso_id">Curso</Label>
                            <Select name="curso_id" defaultValue={grade.curso_id || undefined} required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione um curso..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {cursos.map((c) => (
                                        <SelectItem key={c.id} value={c.id}>{c.nome}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="turno">Turno</Label>
                            <Select name="turno" defaultValue={grade.turno || undefined}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione um turno..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Manhã">Manhã</SelectItem>
                                    <SelectItem value="Tarde">Tarde</SelectItem>
                                    <SelectItem value="Noite">Noite</SelectItem>
                                    <SelectItem value="EaD">EaD</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="flex justify-end gap-2 mt-4">
                            <Link href="/dashboard/grades">
                                <Button variant="outline" type="button">
                                    Cancelar
                                </Button>
                            </Link>
                            <Button type="submit">Salvar Alterações</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>

            <Card className="mt-6">
                <CardHeader>
                    <CardTitle>Disciplinas da Grade</CardTitle>
                    <CardDescription>
                        Gerencie as disciplinas e semestres vinculados a esta matriz curricular.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Form to add new disciplina */}
                    {/* @ts-ignore */}
                    <form action={addDisciplinaToGrade} className="flex gap-4 items-end bg-muted/30 p-4 rounded-lg border">
                        <input type="hidden" name="grade_id" value={grade.id} />
                        <div className="grid gap-2 flex-1">
                            <Label htmlFor="disciplina_id">Adicionar Disciplina</Label>
                            <Select name="disciplina_id" required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {disciplinasCadastradas.map((d) => (
                                        <SelectItem key={d.id} value={d.id}>{d.nome}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2 w-32">
                            <Label htmlFor="semestre">Semestre</Label>
                            <Input
                                id="semestre"
                                name="semestre"
                                type="number"
                                min={1}
                                max={12}
                                placeholder="Ex: 1"
                            />
                        </div>
                        <Button type="submit" size="icon">
                            <Plus className="h-4 w-4" />
                        </Button>
                    </form>

                    {/* Table of mapped disciplinas */}
                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Semestre</TableHead>
                                    <TableHead>Disciplina</TableHead>
                                    <TableHead className="text-right">Ações</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {gradeDisciplinas.map((gd) => (
                                    <TableRow key={gd.id}>
                                        <TableCell>
                                            {gd.semestre ? `${gd.semestre}º Semestre` : "Optativa/Livre"}
                                        </TableCell>
                                        <TableCell className="font-medium">
                                            {/* @ts-ignore */}
                                            {gd.disciplinas?.codigo ? <Badge variant="outline" className="mr-2 font-mono text-xs">{gd.disciplinas.codigo}</Badge> : null}
                                            {/* @ts-ignore */}
                                            {gd.disciplinas?.nome}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {/* @ts-ignore */}
                                            <form action={async () => {
                                                "use server";
                                                await removeDisciplinaFromGrade(grade.id, gd.id);
                                            }}>
                                                <Button variant="ghost" size="icon" type="submit" className="hover:text-destructive">
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </form>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {gradeDisciplinas.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={3} className="text-center text-muted-foreground py-6">
                                            Nenhuma disciplina vinculada a esta grade.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
