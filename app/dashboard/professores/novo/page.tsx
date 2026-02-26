import { createProfessor } from "../actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function NovoProfessorPage() {
    return (
        <div className="flex flex-col gap-6 p-8 max-w-2xl mx-auto w-full">
            <div className="flex items-center gap-4">
                <Link href="/dashboard/professores">
                    <Button variant="outline" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Novo Professor</h1>
                    <p className="text-muted-foreground">
                        Adicione um novo professor ao sistema.
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Dados do Professor</CardTitle>
                    <CardDescription>
                        Preencha as informações do professor abaixo.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={async (formData) => {
                        "use server"
                        await createProfessor(formData)
                    }} className="flex flex-col gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="nome">Nome Completo</Label>
                            <Input
                                id="nome"
                                name="nome"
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
                            <Button type="submit">Salvar Professor</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
