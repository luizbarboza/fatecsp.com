import { PublicNavbar } from "@/components/public-navbar";
import { AlertCircle } from "lucide-react";
import { EntryDialog } from "@/components/entry-dialog";

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen flex-col bg-slate-50">
            <div className="bg-amber-100 dark:bg-amber-900/30 border-b border-amber-200 dark:border-amber-800 px-4 py-2 text-center text-sm text-amber-900 dark:text-amber-200 flex items-center justify-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span><strong>Aviso:</strong> Este é um portal independente mantido por alunos e não possui vínculo oficial com a Fatec SP.</span>
            </div>
            <PublicNavbar />
            <EntryDialog />
            <main className="flex-1">
                {children}
            </main>
            <footer className="w-full border-t bg-background py-6 text-center text-sm text-muted-foreground">
                <div className="container mx-auto px-4">
                    <p>
                        Este é um portal independente criado e mantido pela <strong>comunidade de alunos</strong>.
                        Não possui vínculo oficial com a administração da Fatec SP.
                    </p>
                </div>
            </footer>
        </div>
    );
}
