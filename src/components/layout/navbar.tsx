"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconLogout, IconUser, IconClose } from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface NavbarUser {
  name: string;
  email: string;
  role: "COORDINATOR" | "STUDENT";
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavbarProps {
  user?: NavbarUser | null;
  links?: NavItem[];
  rightSlot?: React.ReactNode;
  onLogout?: () => void;
  showLogout?: boolean;
}

export function Navbar({
  user,
  links,
  rightSlot,
  onLogout,
  showLogout = true,
}: NavbarProps) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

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
    <header className="sticky top-0 z-40 w-full border-b-2 border-zinc-900 bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <Link href={homeHref} className="flex items-center gap-3">
            <Image
              src="/assets/logo-full.svg"
              alt="Byte-a-Byte — Introdução à Programação"
              width={185}
              height={42}
              priority
              className="h-9 w-auto object-contain sm:h-10"
            />
          </Link>
          {user ? (
            <Badge variant="brand" className="hidden sm:inline-flex">
              {user.role === "COORDINATOR" ? "Coordenador" : "Aluno"}
            </Badge>
          ) : null}
        </div>

        {/* Desktop Navigation Links */}
        {links && links.length > 0 && (
          <nav aria-label="Navegação Principal" className="hidden items-center gap-1 xl:gap-2 lg:flex">
            {links.map((item) => (
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md px-2.5 py-1.5 font-mono text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-2.5 py-1.5 font-mono text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
                >
                  {item.label}
                </Link>
              )
            ))}
          </nav>
        )}

        {/* Right Slot & Mobile Toggle */}
        <div className="flex items-center gap-2.5">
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

          {/* Mobile hamburger button */}
          {links && links.length > 0 && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
              aria-expanded={mobileMenuOpen}
              className="flex size-9 items-center justify-center rounded-lg border-2 border-zinc-900 bg-white p-1 text-zinc-900 shadow-pixel-sm transition-transform active:translate-x-0.5 active:translate-y-0.5 lg:hidden"
            >
              {mobileMenuOpen ? (
                <IconClose className="size-5" />
              ) : (
                <svg
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {links && links.length > 0 && mobileMenuOpen && (
        <div className="border-t-2 border-zinc-900 bg-white px-4 py-4 shadow-pixel lg:hidden">
          <nav aria-label="Navegação Mobile" className="flex flex-col gap-2">
            {links.map((item) => (
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg border-2 border-transparent px-3 py-2 font-mono text-sm font-bold text-zinc-900 hover:border-zinc-900 hover:bg-brand-soft"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg border-2 border-transparent px-3 py-2 font-mono text-sm font-bold text-zinc-900 hover:border-zinc-900 hover:bg-brand-soft"
                >
                  {item.label}
                </Link>
              )
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
