import { Suspense } from "react";
import { LogOut } from "lucide-react";
import { navigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { NavLink } from "./nav-link";

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col self-start overflow-y-auto border-r border-border bg-card/40 p-4 md:flex">
      <p className="mb-8 px-3 font-display text-2xl tracking-wide text-primary neon-text">{siteConfig.name}</p>
      <nav aria-label="Main" className="flex flex-1 flex-col gap-1">
        <Suspense>
          {navigation.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              icon={<item.icon className="size-5" aria-hidden />}
            />
          ))}
        </Suspense>
      </nav>
      <a
        href="/logout"
        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        <LogOut className="size-5" aria-hidden />
        Log out
      </a>
    </aside>
  );
}
