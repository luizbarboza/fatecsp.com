import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, GraduationCap, CalendarDays, Users } from "lucide-react"
import Link from "next/link"

export default function Home() {
    return (
        <div className="flex flex-col gap-6 p-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">
                    Visão geral do sistema de gestão acadêmica.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Link href="/dashboard/cursos" className="transition-transform hover:scale-105">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Cursos</CardTitle>
                            <GraduationCap className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">Gerenciar</div>
                            <p className="text-xs text-muted-foreground">
                                Visualizar e editar cursos
                            </p>
                        </CardContent>
                    </Card>
                </Link>
                <Link href="/dashboard/grades" className="transition-transform hover:scale-105">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Grades</CardTitle>
                            <BookOpen className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">Gerenciar</div>
                            <p className="text-xs text-muted-foreground">
                                Matrizes Curriculares
                            </p>
                        </CardContent>
                    </Card>
                </Link>
                <Link href="/dashboard/disciplinas" className="transition-transform hover:scale-105">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Disciplinas</CardTitle>
                            <BookOpen className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">Gerenciar</div>
                            <p className="text-xs text-muted-foreground">
                                Visualizar e editar disciplinas
                            </p>
                        </CardContent>
                    </Card>
                </Link>
                <Link href="/dashboard/professores" className="transition-transform hover:scale-105">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Professores</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">Gerenciar</div>
                            <p className="text-xs text-muted-foreground">
                                Visualizar e editar professores
                            </p>
                        </CardContent>
                    </Card>
                </Link>
                <Link href="/dashboard/ofertas" className="transition-transform hover:scale-105">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Ofertas</CardTitle>
                            <CalendarDays className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">Gerenciar</div>
                            <p className="text-xs text-muted-foreground">
                                Ofertas de disciplinas
                            </p>
                        </CardContent>
                    </Card>
                </Link>
            </div>
        </div>
    )
}
