"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconLogout, IconUser } from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface NavbarUser {
  name: string;
  email: string;
  role: "COORDINATOR" | "STUDENT";
}

export interface NavbarProps {
  user?: NavbarUser | null;
  rightSlot?: React.ReactNode;
  onLogout?: () => void;
  showLogout?: boolean;
}

export function Navbar({
  user,
  rightSlot,
  onLogout,
  showLogout = true,
}: NavbarProps) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = React.useState(false);

  const homeHref =
    user?.role === "COORDINATOR"
      ? "/coordenador"
      : user?.role === "STUDENT"
        ? "/aluno"
        : "/";

  const handleLogout = async () => {
    if (onLogout) {
      onLogout();
      return;
    }
    try {
      setLoggingOut(true);
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-zinc-900 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <Link href={homeHref} className="flex items-center gap-3">
            <Image
              src="/assets/logo-full.svg"
              alt="Byte-a-Byte — Introdução à Programação"
              width={185}
              height={42}
              priority
              className="h-10 w-auto object-contain"
            />
          </Link>
          {user ? (
            <Badge variant="brand" className="hidden sm:inline-flex">
              {user.role === "COORDINATOR" ? "Coordenador" : "Aluno"}
            </Badge>
          ) : null}
        </div>

        <div className="flex items-center gap-3">
          {rightSlot}
          {user ? (
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-lg border-2 border-zinc-900 bg-zinc-50 px-3 py-1.5 text-xs sm:flex">
                <IconUser className="size-4 text-zinc-900" />
                <span className="font-semibold text-zinc-900">{user.name}</span>
              </div>
              {showLogout ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  title="Sair da conta"
                >
                  <IconLogout className="size-4" />
                  <span>{loggingOut ? "Saindo..." : "Sair"}</span>
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
