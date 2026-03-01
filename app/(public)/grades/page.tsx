import { getPublicGrades } from "@/app/actions"
import { SearchInput } from "@/components/search-input"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { LayoutGrid, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function GradesPage({ searchParams }: { searchParams: Promise<{ q?: string, curso_id?: string }> }) {
    const { q, curso_id } = await searchParams
    const grades = await getPublicGrades(q, curso_id)

    return (
        <div className="container mx-auto py-8 px-4 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-muted/30 p-8 rounded-xl border">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Grades Curriculares</h1>
                    <p className="text-muted-foreground text-lg mb-2">
                        Consulte as matrizes curriculares e a distribuição de disciplinas por semestre.
                    </p>
                    {curso_id && (
                        <div className="text-sm text-primary flex items-center gap-2">
                            <span>Filtrando por curso.</span>
                            <Link href="/grades" className="underline hover:text-primary/80">Limpar filtro</Link>
                        </div>
                    )}
                </div>
                <div className="w-full md:w-auto mt-4 md:mt-0">
                    <SearchInput />
                </div>
            </div>

            {grades.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-12 text-center border rounded-xl border-dashed bg-muted/10">
                    <LayoutGrid className="h-12 w-12 text-muted-foreground mb-4 opacity-20" />
                    <h2 className="text-xl font-semibold">Nenhuma grade encontrada</h2>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {grades.map((grade) => (
                        <Card key={grade.id} className="overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                            <div className="h-2 bg-primary w-full" />
                            <CardHeader>
                                <div className="flex justify-between items-start mb-2 gap-2">
                                    {/* @ts-ignore */}
                                    <Badge variant="outline" className="bg-primary/5">
                                        {/* @ts-ignore */}
                                        {grade.cursos?.nome || "Sem Curso"}
                                    </Badge>
                                    {grade.turno && (
                                        <Badge variant="secondary">{grade.turno}</Badge>
                                    )}
                                </div>
                                <CardTitle className="text-xl line-clamp-2">{grade.titulo}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <p className="text-muted-foreground text-sm">
                                    Acesse para ver as disciplinas separadas por semestre.
                                </p>
                            </CardContent>
                            <CardFooter className="flex gap-2">
                                <Link href={`/grades/${grade.id}`} className="w-full">
                                    <Button variant="outline" className="w-full justify-between px-3">
                                        Disciplinas
                                    </Button>
                                </Link>
                                <Link href={`/grades/${grade.id}/horarios`} className="w-full">
                                    <Button variant="default" className="w-full justify-between px-3">
                                        Horários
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
