import { getDisciplinaById, updateDisciplina } from "../actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { notFound } from "next/navigation"

export default async function EditarDisciplinaPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const disciplina = await getDisciplinaById(id)

    if (!disciplina) {
        notFound()
    }

    const updateDisciplinaWithId = async (formData: FormData) => {
        "use server"
        await updateDisciplina(id, formData)
    }
    return (
        <div className="flex flex-col gap-6 max-w-2xl mx-auto w-full">
            <div className="flex items-center gap-4">
                <Link href="/dashboard/disciplinas">
                    <Button variant="outline" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Editar Disciplina</h1>
                    <p className="text-muted-foreground">
                        Altere as informações da disciplina.
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Dados da Disciplina</CardTitle>
                    <CardDescription>
                        Edite as informações da disciplina abaixo.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={updateDisciplinaWithId} className="flex flex-col gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="nome">Nome da Disciplina</Label>
                            <Input
                                id="nome"
                                name="nome"
                                defaultValue={disciplina.nome}
                                placeholder="Ex: Lógica de Programação"
                                required
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="codigo">Código (opcional)</Label>
                            <Input
                                id="codigo"
                                name="codigo"
                                defaultValue={disciplina.codigo || ""}
                                placeholder="Ex: ILP010"
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="ementa">Ementa (opcional)</Label>
                            <Textarea
                                id="ementa"
                                name="ementa"
                                defaultValue={disciplina.ementa || ""}
                                placeholder="Conteúdo programático da disciplina"
                                rows={4}
                            />
                        </div>

                        <div className="flex justify-end gap-2 mt-4">
                            <Link href="/dashboard/disciplinas">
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
