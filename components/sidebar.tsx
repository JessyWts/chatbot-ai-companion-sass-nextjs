"use client";

import { Home, LucideIcon, Plus, Settings } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

import { cn } from "@/lib/utils";

type Routes = {
  label: string;
  icon: LucideIcon;
  href: string;
  pro: boolean;
};

const Sidebar = () => {
  const pathName = usePathname();
  const router = useRouter();

  const routes: Array<Routes> = [
    {
      label: "Home",
      icon: Home,
      href: "/",
      pro: false,
    },
    {
      label: "Create",
      icon: Plus,
      href: "/companion/new",
      pro: true,
    },
    {
      label: "Settings",
      icon: Settings,
      href: "/settings",
      pro: false,
    },
  ];

  const onNavigate = (url: string, isPro: boolean) => {
    // TODO check if PRO
    // if (isPro) {
    //   return;
    // }
    router.push(url);
  };

  return (
    <div className="space-y-4 flex flex-col h-full text-primary bg-secondary border-r border-border">
      <div className="p-3 flex flex-1 justify-center">
        <div className="space-y-2">
          {routes.map((route) => (
            <div
              onClick={() => onNavigate(route.href, route.pro)}
              key={route.href}
              className={cn(
                "text-muted-foreground text-xs p-3 w-full justify-start font-medium cursor-pointer hover:text-primary hover:bg-primary/10 rounded-lg transition",
                pathName === route.href && "bg-primary/10 text-primary"
              )}
            >
              <div className="flex flex-col gap-y-2 items-center flex-1">
                <route.icon className="h-4 w-4" />
                {route.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
