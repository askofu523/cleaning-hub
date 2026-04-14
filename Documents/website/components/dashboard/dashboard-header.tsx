"use client";

import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/site/theme-toggle";

export function DashboardHeader({
  name
}: {
  name?: string | null;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-[1.75rem] border border-border/60 bg-white/80 p-6 shadow-sm backdrop-blur dark:bg-slate-950/70 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
          Admin Dashboard
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Welcome back{name ? `, ${name}` : ""}</h1>
        <p className="mt-2 text-muted-foreground">
          Review quote requests, update booking status, and keep your pipeline organized.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <Button variant="outline" onClick={() => signOut({ callbackUrl: "/" })}>
          Sign Out
        </Button>
      </div>
    </div>
  );
}
