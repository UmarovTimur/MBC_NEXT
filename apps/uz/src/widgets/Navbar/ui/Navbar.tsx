"use client";

import { ContainerWidth } from "@/shared/ui/Container";
import { ThemeSwitcher } from "@/shared/ui/ThemeSwitcher/ThemeSwitcher";
import { MobileNavbar } from "./MobileNavbar";
import { cn } from "@/shared/lib/utils";
import { ReactNode } from "react";
// Direct imports: the feature barrel also re-exports server-only NextPrevLinks.
import { BooksList } from "@/features/bible-navigation/ui/BooksList";
import { ChaptersTableTrigger } from "@/features/bible-navigation/ui/ChaptersTable";
import { AppLink } from "@/shared/ui/AppLink";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const Navbar = ({ actions }: { actions?: ReactNode }) => {
  // usePathname() is basePath-relative: "/" is the uz home (/mcdonald/ in prod).
  const isHome = usePathname() === "/";

  const logo = (
    <span className="text-xl font-bold text-black dark:text-white/80">
      <span className="text-green-700 uppercase">Kitobook</span>
      <span className="text-amber-800">.com</span>
    </span>
  );

  return (
    <header
      className={cn(
        "top-0 py-4 border-b",
        " border-border outline-ring/50 fixed w-full bg-white dark:bg-zinc-950 z-50",
      )}
    >
      <ContainerWidth className="relative flex items-center justify-between">
        <div className="flex gap-x-6 items-center">
          {/* On the uz home the logo leaves for the site root (kitobook.com/);
              elsewhere next/link prepends basePath → uz home (/mcdonald/). */}
          {isHome ? <a href="/">{logo}</a> : <Link href="/">{logo}</Link>}
          <div className="hidden lg:flex gap-x-5 pt-1.5 text-sm ">
            <AppLink href="https://kitobook.com/kitoblar/audio/">Audiokitoblar</AppLink>
            <AppLink href="https://kitobook.com/symphony/">Simfoniya</AppLink>
            <AppLink href="https://www.kitobook.com/web/guvohliklar-va-vazlari/masihiy-vazlari.html">
              Guvohliklar
            </AppLink>
            <AppLink href="https://www.kitobook.com/web/video">VIDEO</AppLink>
            <AppLink href="https://kitobook.com/uzmusic">UzMusic</AppLink>
          </div>
        </div>
        <div className="gap-x-3 flex items-center">
          <MobileNavbar />
          <div className="hidden lg:flex gap-x-3">
            {actions}
            <BooksList />
            {<ChaptersTableTrigger />}
            <ThemeSwitcher />
          </div>
        </div>
      </ContainerWidth>
    </header>
  );
};