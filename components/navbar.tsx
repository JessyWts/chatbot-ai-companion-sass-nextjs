"use client";

import { UserButton } from "@clerk/nextjs";
import { Sparkles } from "lucide-react";
import { Poppins } from "next/font/google";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import MobileSidebar from "@/components/mobile-sidebar";

const font = Poppins({ subsets: ["latin"], weight: "600" });

export const Navbar = () => {
  return (
    <div className="fixed w-full z-50 flex justify-between items-center border-b border-primary/10 bg-secondary py-2 px-4 h-16">
      <div className="flex items-center">
        <MobileSidebar />
        <Link href="/" className="ml-2 text-lg font-bold">
          <h1
            className={cn(
              "hidden md:block text-xl md:text-3xl font-bold text-primary",
              font.className
            )}
          >
            companion.ia
          </h1>
        </Link>
      </div>
      <div className="flex items-center gap-x-3">
        <Button size={"sm"} variant={"premium"}>
          Upgrade
          <Sparkles className="fill-white text-white h-4 w-4" />
        </Button>
        <ThemeToggle />
        <UserButton showName />
      </div>
    </div>
  );
};
