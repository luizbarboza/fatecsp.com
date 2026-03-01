import { createDisciplina } from "../actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default async function NovaDisciplinaPage() {
    return (
        <div className="flex flex-col gap-6 max-w-2xl mx-auto w-full">
            <div className="flex items-center gap-4">
                <Link href="/dashboard/disciplinas">
                    <Button variant="outline" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Nova Disciplina</h1>
                    <p className="text-muted-foreground">
                        Adicione uma nova disciplina ao sistema.
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Dados da Disciplina</CardTitle>
                    <CardDescription>
                        Preencha as informações da disciplina abaixo.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={async (formData) => {
                        "use server"
                        await createDisciplina(formData)
                    }} className="flex flex-col gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="nome">Nome da Disciplina</Label>
                            <Input
                                id="nome"
                                name="nome"
                                placeholder="Ex: Lógica de Programação"
                                required
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="codigo">Código (opcional)</Label>
                            <Input
                                id="codigo"
                                name="codigo"
                                placeholder="Ex: ILP010"
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="ementa">Ementa (opcional)</Label>
                            <Textarea
                                id="ementa"
                                name="ementa"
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
                            <Button type="submit">Salvar Disciplina</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
