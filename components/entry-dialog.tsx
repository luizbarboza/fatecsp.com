"use client"

import { useEffect, useState } from "react"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { AlertCircle } from "lucide-react"

export function EntryDialog() {
    const [open, setOpen] = useState(false)

    useEffect(() => {
        // Verifica se o usuário já viu o aviso
        const hasSeenDisclaimer = localStorage.getItem("fatecsp-disclaimer-seen")
        if (!hasSeenDisclaimer) {
            setOpen(true)
        }
    }, [])

    const handleAccept = () => {
        localStorage.setItem("fatecsp-disclaimer-seen", "true")
        setOpen(false)
    }

    // Prevent hydration mismatch by returning null initially if needed,
    // but AlertDialog handles it gracefully by not rendering content until open is true.
    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogContent>
                <AlertDialogHeader className="flex flex-col items-center text-center">
                    <div className="bg-amber-100 dark:bg-amber-900/30 p-3 rounded-full mb-4">
                        <AlertCircle className="h-8 w-8 text-amber-600 dark:text-amber-400" />
                    </div>
                    <AlertDialogTitle className="text-xl">Aviso Importante</AlertDialogTitle>
                    <AlertDialogDescription className="text-base mt-2">
                        Bem-vindo ao <strong>fatecsp.com</strong>!
                        <br /><br />
                        Gostaríamos de informar que este é um portal <strong>independente</strong> desenvolvido e mantido de forma não-oficial pela comunidade de alunos.
                        <br /><br />
                        Nós utilizamos este espaço para facilitar a visualização de horários, disciplinas e grades, mas não possuímos qualquer vínculo com a administração oficial da Fatec SP.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="sm:justify-center mt-6">
                    <AlertDialogAction onClick={handleAccept} className="w-full sm:w-auto">
                        Entendi e quero continuar
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
