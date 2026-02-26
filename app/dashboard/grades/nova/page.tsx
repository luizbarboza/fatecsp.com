import { createGrade } from "../actions"
import { getCursos } from "@/app/dashboard/cursos/actions"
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

export default async function NovaGradePage() {
    const cursos = await getCursos()

    return (
        <div className="flex flex-col gap-6 p-8 max-w-2xl mx-auto w-full">
            <div className="flex items-center gap-4">
                <Link href="/dashboard/grades">
                    <Button variant="outline" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Nova Grade</h1>
                    <p className="text-muted-foreground">
                        Adicione uma nova matriz/grade curricular para um curso.
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Dados da Grade</CardTitle>
                    <CardDescription>
                        Preencha as informações da grade abaixo.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {/* @ts-ignore - Supress async action warning */}
                    <form action={async (formData) => {
                        "use server"
                        await createGrade(formData)
                    }} className="flex flex-col gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="titulo">Título da Grade</Label>
                            <Input
                                id="titulo"
                                name="titulo"
                                placeholder="Ex: Banco de Dados - Diurno"
                                required
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="curso_id">Curso Pertencente</Label>
                            <Select name="curso_id" required>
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
                            <Select name="turno">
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
                            <Button type="submit">Salvar Grade</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
