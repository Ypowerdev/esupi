import { useState } from "react";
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
import Loader from "./components/Loader";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import AuthPageBackground from "./pages/AuthPageBackground";

function Router() {
  return (
    <Switch>
      <Route path="/" component={AuthPage} />
      <Route path="/background" component={AuthPageBackground} />
      <Route path="/home" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, isLoading } = useAuth();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const hideSidebar = user === null;

  const hideHeader = true; // Добавляем условие для скрытия header
  // bg-[url('../../public/bg-login.png')] bg-cover bg-center
  return (
    <>
      <div
        className="h-screen flex flex-col "
        style={{ backgroundColor: "rgba(243,244,246,1)" }}
      >
        {!hideHeader && <Header toggleSidebar={toggleSidebar} />}

        <div className="flex flex-1 min-h-0 overflow-hidden">
          <div className="flex flex-2 gap-2">
            {!hideSidebar && (
              <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />
            )}
          </div>
          <main className="flex-1 overflow-y-auto flex flex-col items-center justify-center">
            {children}
          </main>
        </div>
      </div>

      <Loader isLoading={isLoading} />
    </>
  );
}

{
  /* <>
  <div
    className="h-screen flex flex-col "
    style={{ backgroundColor: "rgba(243,244,246,1)" }}
  >
    {!hideHeader && <Header toggleSidebar={toggleSidebar} />}

    <div className="flex flex-1 min-h-0 overflow-hidden px-6 pt-4 pb-14">
      <div className="flex flex-2 gap-2 pb-6 pr-2">
        {!hideSidebar && (
          <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />
        )}
      </div>
      <main className="flex-1 overflow-y-auto flex flex-col items-center justify-center pl-3 pr-3">
        {children}
      </main>
    </div>
  </div>

  <Loader isLoading={isLoading} />
</>; */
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
