import { getProfessorById, updateProfessor } from "../actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { notFound } from "next/navigation"

export default async function EditarProfessorPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const professor = await getProfessorById(id)

    if (!professor) {
        notFound()
    }

    const updateProfessorWithId = async (formData: FormData) => {
        "use server"
        await updateProfessor(id, formData)
    }
    return (
        <div className="flex flex-col gap-6 p-8 max-w-2xl mx-auto w-full">
            <div className="flex items-center gap-4">
                <Link href="/dashboard/professores">
                    <Button variant="outline" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Editar Professor</h1>
                    <p className="text-muted-foreground">
                        Altere as informações do professor.
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Dados do Professor</CardTitle>
                    <CardDescription>
                        Edite as informações do professor abaixo.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={updateProfessorWithId} className="flex flex-col gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="nome">Nome Completo</Label>
                            <Input
                                id="nome"
                                name="nome"
                                defaultValue={professor.nome}
                                placeholder="Ex: João da Silva"
                                required
                            />
                        </div>
                        <div className="flex justify-end gap-2 mt-4">
                            <Link href="/dashboard/professores">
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
