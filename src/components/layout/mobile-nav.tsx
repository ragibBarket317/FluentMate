import { Suspense } from "react";
import { navigation } from "@/config/navigation";
import { NavLink } from "./nav-link";

export function MobileNav() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-10 flex justify-around border-t border-border bg-card/95 p-2 backdrop-blur md:hidden"
    >
      <Suspense>
        {navigation.map((item) => (
          <NavLink
            key={item.href}
            href={item.href}
            label={item.label}
            icon={<item.icon className="size-5" aria-hidden />} compact
          />
        ))}
      </Suspense>
    </nav>
  );
}
