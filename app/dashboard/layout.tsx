import { Sidebar } from "@/components/sidebar";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen w-full overflow-hidden flex-col md:flex-row">
            {/* Mobile Header */}
            <header className="flex h-14 items-center justify-between border-b bg-muted/40 px-4 md:hidden">
                <div className="font-semibold text-lg">fatecsp.com</div>
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" size="icon" className="shrink-0 md:hidden">
                            <Menu className="h-5 w-5" />
                            <span className="sr-only">Toggle navigation menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-[280px] p-0">
                        <SheetTitle className="sr-only">Menu de Navegação</SheetTitle>
                        <SheetDescription className="sr-only">Navegue pelas páginas do sistema</SheetDescription>
                        <Sidebar />
                    </SheetContent>
                </Sheet>
            </header>

            {/* Desktop Sidebar */}
            <div className="hidden md:block w-64 border-r bg-muted/40 h-full">
                <Sidebar />
            </div>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-background p-4 md:p-8">
                {children}
            </main>
        </div>
    );
}
