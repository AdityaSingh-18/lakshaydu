"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  LogIn,
  LogOut,
  Menu,
  User,
  X,
} from "lucide-react";

interface AuthUser {
  id: number;
  firstName: string;
  email: string;
  mobile: string;
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const accountRef = useRef<HTMLDivElement>(null);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  const [user, setUser] = useState<AuthUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [logoutLoading, setLogoutLoading] = useState(false);

  const checkAuthentication = useCallback(async () => {
    try {
      const response = await fetch("/api/auth/me", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("Authentication check failed:", error);
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuthentication();
  }, [checkAuthentication, pathname]);

  useEffect(() => {
    const handleAuthChanged = () => {
      setAuthLoading(true);
      checkAuthentication();
    };

    window.addEventListener("auth-changed", handleAuthChanged);

    return () => {
      window.removeEventListener(
        "auth-changed",
        handleAuthChanged
      );
    };
  }, [checkAuthentication]);

  // Close account dropdown when clicking outside.
  useEffect(() => {
    const closeAccountMenu = (event: MouseEvent) => {
      if (
        accountRef.current &&
        !accountRef.current.contains(event.target as Node)
      ) {
        setIsAccountMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", closeAccountMenu);

    return () => {
      document.removeEventListener("mousedown", closeAccountMenu);
    };
  }, []);

  // Close mobile menu after navigation.
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsAccountMenuOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    if (logoutLoading) return;

    setLogoutLoading(true);

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Logout failed");
      }

      setUser(null);
      setIsAccountMenuOpen(false);
      setIsMobileMenuOpen(false);

      window.dispatchEvent(new Event("auth-changed"));

      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Unable to logout"
      );
    } finally {
      setLogoutLoading(false);
    }
  };

  // Hide public header on admin routes.
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="absolute left-0 top-0 z-50 w-full bg-gradient-to-b from-black/80 via-black/40 to-transparent">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 md:gap-4"
          aria-label="Go to homepage"
        >
          <div className="relative h-10 w-10 flex-shrink-0 md:h-18 md:w-30">
            <Image
              src="/img/lo.png"
              alt="Lakseraj Logo"
              fill
              priority
              className="object-contain"
            />
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 text-[14px] font-medium lg:flex">
          <NavLink href="/" pathname={pathname}>
            Home
          </NavLink>

          <NavLink href="/about" pathname={pathname}>
            About Us
          </NavLink>

          <button
            type="button"
            className="flex items-center gap-1.5 pb-1.5 text-gray-200 transition-colors hover:text-white"
          >
            Colleges
            <ChevronDown
              size={14}
              className="mt-0.5 text-gray-400"
            />
          </button>

          <NavLink href="/contact" pathname={pathname}>
            Contact
          </NavLink>
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 lg:flex">


          {!authLoading && (
            <>
              {user ? (
                <div ref={accountRef} className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setIsAccountMenuOpen((previous) => !previous)
                    }
                    className="flex min-w-[140px] items-center justify-between gap-2 rounded-md border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/20"
                    aria-expanded={isAccountMenuOpen}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#F3C657] text-black">
                        <User size={15} />
                      </span>

                      <span className="max-w-[110px] truncate">
                        {user.firstName}
                      </span>
                    </span>

                    <ChevronDown
                      size={15}
                      className={`flex-shrink-0 transition-transform ${isAccountMenuOpen ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {isAccountMenuOpen && (
                    <div className="absolute right-0 top-[calc(100%+10px)] w-64 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl">
                      <div className="border-b border-gray-100 px-4 py-3">
                        <p className="truncate text-sm font-semibold text-gray-900">
                          {user.firstName}
                        </p>

                        <p className="mt-0.5 truncate text-xs text-gray-500">
                          {user.email}
                        </p>

                        <p className="mt-0.5 text-xs text-gray-500">
                          +91 {user.mobile}
                        </p>
                      </div>

                      <div className="p-2">


                        <button
                          type="button"
                          onClick={handleLogout}
                          disabled={logoutLoading}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          <LogOut size={17} />
                          {logoutLoading
                            ? "Logging out..."
                            : "Logout"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <></>
              )}
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="rounded-md p-2 text-white lg:hidden"
          onClick={() =>
            setIsMobileMenuOpen((previous) => !previous)
          }
          aria-label={
            isMobileMenuOpen ? "Close menu" : "Open menu"
          }
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? (
            <X size={28} />
          ) : (
            <Menu size={28} />
          )}
        </button>
      </div>

      {/* Mobile navigation */}
      {isMobileMenuOpen && (
        <div className="absolute left-0 top-full flex w-full flex-col gap-4 border-t border-gray-800 bg-[#0a0a0a]/95 p-6 shadow-2xl backdrop-blur-lg lg:hidden">
          {user && (
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#F3C657] text-black">
                <User size={20} />
              </span>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  {user.firstName}
                </p>

                <p className="truncate text-xs text-gray-400">
                  {user.email}
                </p>

                <p className="text-xs text-gray-400">
                  +91 {user.mobile}
                </p>
              </div>
            </div>
          )}

          <MobileNavLink href="/">Home</MobileNavLink>
          <MobileNavLink href="/about">About Us</MobileNavLink>

          <button
            type="button"
            className="flex items-center justify-between border-b border-gray-800 pb-3 text-left text-base font-medium text-gray-300 transition hover:text-white"
          >
            Colleges
            <ChevronDown size={18} />
          </button>

          <MobileNavLink href="/contact">Contact</MobileNavLink>

          <Link
            href="/campus"
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-md bg-[#F3C657] px-6 py-3.5 text-[15px] font-semibold text-black transition-colors hover:bg-[#e0b549]"
          >
            {user ? "Open Campus" : "Apply Now"}
            <ArrowRight size={18} strokeWidth={2.5} />
          </Link>

          {!authLoading &&
            (user ? (
              <button
                type="button"
                onClick={handleLogout}
                disabled={logoutLoading}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-red-400/30 bg-red-500/10 px-6 py-3.5 text-[15px] font-semibold text-red-300 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <LogOut size={18} />
                {logoutLoading ? "Logging out..." : "Logout"}
              </button>
            ) : (
              <></>
            ))}
        </div>
      )}
    </header>
  );
}

function NavLink({
  href,
  pathname,
  children,
}: {
  href: string;
  pathname: string;
  children: React.ReactNode;
}) {
  const isActive =
    href === "/"
      ? pathname === "/"
      : pathname.startsWith(href);

  return (
    <div className="relative flex flex-col items-center">
      <Link
        href={href}
        className={`pb-1.5 transition-colors ${isActive
            ? "text-white"
            : "text-gray-200 hover:text-white"
          }`}
      >
        {children}
      </Link>

      {isActive && (
        <span className="absolute bottom-0 h-[2px] w-full bg-[#F3C657]" />
      )}
    </div>
  );
}

function MobileNavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="border-b border-gray-800 pb-3 text-base font-medium text-gray-300 transition hover:text-white"
    >
      {children}
    </Link>
  );
}