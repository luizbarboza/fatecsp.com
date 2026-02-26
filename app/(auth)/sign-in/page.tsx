import { signIn } from "../actions"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
    const resolvedParams = await searchParams;

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold tracking-tight text-foreground">Bem-vindo de volta</h1>
                <p className="text-sm text-muted-foreground">Entre com sua conta para acessar o painel</p>
            </div>

            <form action={signIn} className="flex flex-col gap-4">
                <div className="space-y-1">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        name="email"
                        placeholder="seu@email.com"
                        required
                        type="email"
                    />
                </div>
                <div className="space-y-1">
                    <Label htmlFor="password">Senha</Label>
                    <Input
                        id="password"
                        name="password"
                        required
                        type="password"
                    />
                </div>

                {resolvedParams?.error && (
                    <p className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/50 p-3 rounded-md border border-red-200 dark:border-red-900">
                        {resolvedParams.error}
                    </p>
                )}

                {resolvedParams?.message && (
                    <p className="text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/50 p-3 rounded-md border border-green-200 dark:border-green-900">
                        {resolvedParams.message}
                    </p>
                )}

                <Button className="mt-2 w-full" type="submit">
                    Entrar
                </Button>
            </form>

            <div className="text-center text-sm text-muted-foreground">
                Não tem uma conta?{" "}
                <Link href="/sign-up" className="text-primary hover:underline">
                    Criar conta
                </Link>
            </div>
        </div>
    )
}
