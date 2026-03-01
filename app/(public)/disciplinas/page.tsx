import { getPublicDisciplinas } from "@/app/actions"
import { SearchInput } from "@/components/search-input"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { ArrowRight, BookOpen } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default async function DisciplinasPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
    const { q } = await searchParams
    const disciplinas = await getPublicDisciplinas(q)

    return (
        <div className="container mx-auto py-8 px-4 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-muted/30 p-8 rounded-xl border">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Disciplinas</h1>
                    <p className="text-muted-foreground text-lg">
                        Consulte o catálogo de disciplinas da instituição.
                    </p>
                </div>
                <div className="w-full md:w-auto mt-4 md:mt-0">
                    <SearchInput />
                </div>
            </div>

            {disciplinas.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-12 text-center border rounded-xl border-dashed bg-muted/10">
                    <BookOpen className="h-12 w-12 text-muted-foreground mb-4 opacity-20" />
                    <h2 className="text-xl font-semibold">Nenhuma disciplina encontrada</h2>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {disciplinas.map((disciplina) => (
                        <Card key={disciplina.id} className="overflow-hidden hover:shadow-md transition-shadow">
                            <div className="h-2 bg-primary w-full" />
                            <CardHeader>
                                <CardTitle className="text-xl flex items-center gap-2">
                                    {disciplina.codigo ? <Badge variant="outline" className="font-mono text-sm">{disciplina.codigo}</Badge> : null}
                                    {disciplina.nome}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm line-clamp-4">
                                    {disciplina.ementa || "Sem ementa disponível."}
                                </p>
                            </CardContent>
                            <CardFooter>
                                <Link href={`/ofertas?disciplina_id=${disciplina.id}`} className="w-full">
                                    <Button variant="outline" className="w-full justify-between">
                                        Ver Horários Ofertados
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </Link>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
