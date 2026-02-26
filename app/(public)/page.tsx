import Link from "next/link"
import { BookOpen, GraduationCap, LayoutGrid, CalendarDays, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-[calc(100vh-64px)]">
            <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 bg-gradient-to-b from-primary/10 to-background">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
                    Bem-vindo ao <span className="text-primary">fatecsp.com</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-[600px] mb-8">
                    O portal público para consulta de cursos, matrizes curriculares, disciplinas e o quadro de horários da instituição.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                    <Link href="/ofertas">
                        <Button size="lg" className="gap-2">
                            <CalendarDays className="h-5 w-5" />
                            Quadro de Horários
                        </Button>
                    </Link>
                    <Link href="/cursos">
                        <Button variant="outline" size="lg" className="gap-2">
                            <GraduationCap className="h-5 w-5" />
                            Explorar Cursos
                        </Button>
                    </Link>
                </div>
            </section>

            <section className="py-16 px-4 bg-muted/30">
                <div className="container mx-auto max-w-5xl">
                    <h2 className="text-3xl font-bold text-center mb-12">Consulta Rápida</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Link href="/cursos" className="group">
                            <div className="flex flex-col h-full bg-background rounded-xl border p-6 hover:shadow-md transition-all hover:border-primary/50">
                                <GraduationCap className="h-10 w-10 text-primary mb-4" />
                                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">Cursos Oferecidos</h3>
                                <p className="text-muted-foreground flex-1">
                                    Conheça os cursos de tecnologia disponíveis, suas durações e turnos.
                                </p>
                                <div className="mt-4 flex items-center text-sm font-medium text-primary">
                                    Acessar <ArrowRight className="ml-1 h-4 w-4" />
                                </div>
                            </div>
                        </Link>

                        <Link href="/grades" className="group">
                            <div className="flex flex-col h-full bg-background rounded-xl border p-6 hover:shadow-md transition-all hover:border-primary/50">
                                <LayoutGrid className="h-10 w-10 text-primary mb-4" />
                                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">Grades Curriculares</h3>
                                <p className="text-muted-foreground flex-1">
                                    Visualize a matriz curricular de cada curso, semestre a semestre.
                                </p>
                                <div className="mt-4 flex items-center text-sm font-medium text-primary">
                                    Acessar <ArrowRight className="ml-1 h-4 w-4" />
                                </div>
                            </div>
                        </Link>

                        <Link href="/disciplinas" className="group">
                            <div className="flex flex-col h-full bg-background rounded-xl border p-6 hover:shadow-md transition-all hover:border-primary/50">
                                <BookOpen className="h-10 w-10 text-primary mb-4" />
                                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">Disciplinas</h3>
                                <p className="text-muted-foreground flex-1">
                                    Consulte a ementa e os detalhes de todas as matérias lecionadas.
                                </p>
                                <div className="mt-4 flex items-center text-sm font-medium text-primary">
                                    Acessar <ArrowRight className="ml-1 h-4 w-4" />
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
