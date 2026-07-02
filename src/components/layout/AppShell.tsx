import type { ReactNode } from "react";
import { Header } from "./Header";
import { ListDrawer } from "@/features/list/ListDrawer";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6">
        {children}
      </main>
      <ListDrawer />
    </div>
  );
}
