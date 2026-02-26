import React from "react"
import { BookOpen } from "lucide-react"
import Link from "next/link"

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
            <div className="mb-8 flex items-center justify-center gap-2">
                <BookOpen className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold tracking-tight text-foreground">Fatec SP</span>
            </div>
            <div className="w-full max-w-sm rounded-2xl bg-card text-card-foreground p-8 shadow-xl border border-border">
                {children}
            </div>
        </div>
    )
}
