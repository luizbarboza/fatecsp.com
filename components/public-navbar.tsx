import Link from "next/link"
import { BookOpen, GraduationCap, Library, LayoutGrid, CalendarDays, Map } from "lucide-react"

export function PublicNavbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tighter">
                    <Library className="h-6 w-6 text-primary" />
                    <span>fatecsp.com</span>
                </Link>

                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    <Link href="/cursos" className="transition-colors hover:text-primary flex items-center gap-2">
                        <GraduationCap className="h-4 w-4" />
                        Cursos
                    </Link>
                    <Link href="/grades" className="transition-colors hover:text-primary flex items-center gap-2">
                        <LayoutGrid className="h-4 w-4" />
                        Grades
                    </Link>
                    <Link href="/disciplinas" className="transition-colors hover:text-primary flex items-center gap-2">
                        <BookOpen className="h-4 w-4" />
                        Disciplinas
                    </Link>
                    <Link href="/ofertas" className="transition-colors hover:text-primary flex items-center gap-2">
                        <CalendarDays className="h-4 w-4" />
                        Quadro de Horários
                    </Link>
                    <Link href="/mapa" className="transition-colors hover:text-primary flex items-center gap-2">
                        <Map className="h-4 w-4" />
                        Mapa do Campus
                    </Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Link href="/sign-in" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                        Entrar
                    </Link>
                </div>
            </div>

            {/* Mobile nav placeholder - can be expanded later if needed */}
            <div className="flex md:hidden items-center justify-around h-12 border-t px-2 bg-muted/20 text-xs">
                <Link href="/cursos" className="flex flex-col items-center gap-1 p-1">
                    <GraduationCap className="h-4 w-4" />
                    Cursos
                </Link>
                <Link href="/grades" className="flex flex-col items-center gap-1 p-1">
                    <LayoutGrid className="h-4 w-4" />
                    Grades
                </Link>
                <Link href="/disciplinas" className="flex flex-col items-center gap-1 p-1">
                    <BookOpen className="h-4 w-4" />
                    Disciplinas
                </Link>
                <Link href="/ofertas" className="flex flex-col items-center gap-1 p-1">
                    <CalendarDays className="h-4 w-4" />
                    Horários
                </Link>
                <Link href="/mapa" className="flex flex-col items-center gap-1 p-1">
                    <Map className="h-4 w-4" />
                    Mapa
                </Link>
            </div>
        </header>
    )
}
