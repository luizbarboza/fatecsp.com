"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { createClient } from "@/utils/supabase/server"

export async function signIn(formData: FormData) {
    const supabase = await createClient()

    const email = formData.get("email") as string
    const password = formData.get("password") as string

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (error) {
        return redirect("/sign-in?error=" + encodeURIComponent(error.message))
    }

    revalidatePath("/", "layout")
    redirect("/dashboard")
}

export async function signUp(formData: FormData) {
    const supabase = await createClient()

    // We can include a name or let it be just email/password
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    // Note: the url for confirmation needs to match what we put in our route handler
    // usually headers().get("origin") + "/confirm" but we can let Supabase use the default SITE_URL and append our route

    const { error } = await supabase.auth.signUp({
        email,
        password,
    })

    if (error) {
        return redirect("/sign-up?error=" + encodeURIComponent(error.message))
    }

    return redirect("/sign-up?message=Verifique seu e-mail para confirmar seu cadastro.")
}

export async function signOut() {
    const supabase = await createClient()
    await supabase.auth.signOut()

    revalidatePath("/", "layout")
    redirect("/sign-in")
}
