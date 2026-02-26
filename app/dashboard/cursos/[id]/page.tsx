import { getCursoById, updateCurso } from "../actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { notFound } from "next/navigation"

export default async function EditarCursoPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const curso = await getCursoById(id)

    if (!curso) {
        notFound()
    }

    const updateCursoWithId = async (formData: FormData) => {
        "use server"
        await updateCurso(id, formData)
    }
    return (
        <div className="flex flex-col gap-6 p-8 max-w-2xl mx-auto w-full">
            <div className="flex items-center gap-4">
                <Link href="/dashboard/cursos">
                    <Button variant="outline" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Editar Curso</h1>
                    <p className="text-muted-foreground">
                        Altere as informações do curso.
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Dados do Curso</CardTitle>
                    <CardDescription>
                        Edite as informações do curso abaixo.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={updateCursoWithId} className="flex flex-col gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="nome">Nome do Curso</Label>
                            <Input
                                id="nome"
                                name="nome"
                                defaultValue={curso.nome}
                                placeholder="Ex: Análise e Desenvolvimento de Sistemas"
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="descricao">Descrição</Label>
                            <Textarea
                                id="descricao"
                                name="descricao"
                                defaultValue={curso.descricao || ""}
                                placeholder="Descrição opcional do curso"
                                rows={4}
                            />
                        </div>
                        <div className="flex justify-end gap-2 mt-4">
                            <Link href="/dashboard/cursos">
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
