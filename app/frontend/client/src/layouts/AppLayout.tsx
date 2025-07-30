import { useState } from "react";
import Sidebar from "@/components/SideBar/Sidebar";
import Header from "@/components/Header/Header";
import { useAuth } from "@/hooks/use-auth";
import Loader from "@/components/Loader/Loader";

export function AppLayout({ children }: { children: React.ReactNode }) {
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
