"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { GraduationCap, BookOpen, Users, CalendarDays, LayoutDashboard } from "lucide-react"

const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Cursos", href: "/dashboard/cursos", icon: GraduationCap },
    { name: "Grades", href: "/dashboard/grades", icon: BookOpen },
    { name: "Disciplinas", href: "/dashboard/disciplinas", icon: BookOpen },
    { name: "Professores", href: "/dashboard/professores", icon: Users },
    { name: "Ofertas", href: "/dashboard/ofertas", icon: CalendarDays },
]

export function Sidebar({ className }: { className?: string }) {
    const pathname = usePathname()

    return (
        <div className={cn("flex h-full w-full flex-col border-r bg-muted/40", className)}>
            <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                <Link href="/" className="flex items-center gap-2 font-semibold">
                    <span className="font-semibold text-lg">fatecsp.com</span>
                </Link>
            </div>
            <div className="flex-1 overflow-auto py-2">
                <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                                    isActive ? "bg-muted text-primary" : ""
                                )}
                            >
                                <item.icon className="h-4 w-4" />
                                {item.name}
                            </Link>
                        )
                    })}
                </nav>
            </div>
        </div>
    )
}
