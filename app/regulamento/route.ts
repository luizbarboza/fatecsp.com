export async function GET() {
    const res = await fetch(
        "https://www.fatecsp.br/paginas/pdf/Deliberacao-106-2025.pdf"
    )

    const buffer = await res.arrayBuffer()

    return new Response(buffer, {
        headers: {
            "Content-Type": "application/pdf",
        },
    })
}