import { useState } from "react";
import { useAuth } from '@/hooks/use-auth';
import { Route, Switch } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Home from "./pages/Home";
import AuthPage from "./pages/AuthPage";
import { useLocation } from "wouter";
import { AuthProvider } from "@/hooks/use-auth";

function Router() {
    const [location] = useLocation();

    return (
        <Switch>
            <Route path="/" component={AuthPage} />
            <Route path="/home" component={Home} />
            <Route component={NotFound} />
        </Switch>
    );
}

function AppLayout({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [location] = useLocation();

    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

    const hideSidebar =
        location === "/" ||
        location === "/auth" ||
        location === "/projects" ||
        location === "/vacancies" ||
        location.startsWith("/projects/") ||
        location.startsWith("/vacancies/");

    const hideHeader = true // Добавляем условие для скрытия header

    return (
        <div className="h-screen flex flex-col">
            {!hideHeader && <Header toggleSidebar={toggleSidebar} />}
            <div className="flex flex-1 min-h-0 overflow-hidden">
                {!hideSidebar && (
                    <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />
                )}
                <main className="flex-1 overflow-y-auto flex flex-col items-center justify-center p-3">
                    {children}
                </main>
            </div>
        </div>
    );
}

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <TooltipProvider>
                    <Toaster />
                    <AppLayout>
                        <Router />
                    </AppLayout>
                </TooltipProvider>
            </AuthProvider>
        </QueryClientProvider>
    );
}

export default App;
