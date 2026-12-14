import type { ReactNode } from "react";
import { MobileNav } from "./mobile-nav";
import { Sidebar } from "./sidebar";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-dvh">
      <Sidebar />
      <main className="flex-1 px-4 pb-24 pt-6 md:px-8 md:pb-8">{children}</main>
      <MobileNav />
    </div>
  );
}
