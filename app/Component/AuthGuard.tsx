"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import LoginModal from "./LoginModal";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const [authStatus, setAuthStatus] =
    useState<AuthStatus>("loading");

  const verifySession = useCallback(async () => {
    try {
      const response = await fetch("/api/auth/me", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setAuthStatus("authenticated");
      } else {
        setAuthStatus("unauthenticated");
      }
    } catch (error) {
      console.error("Session verification failed:", error);
      setAuthStatus("unauthenticated");
    }
  }, []);

  useEffect(() => {
    verifySession();
  }, [verifySession]);

  if (authStatus === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#040814] text-white">
        <div className="flex flex-col items-center gap-3">
          <Loader2
            size={30}
            className="animate-spin text-[#E6B964]"
          />

          <p className="text-sm text-white/70">
            Checking your session...
          </p>
        </div>
      </div>
    );
  }

  if (authStatus === "unauthenticated") {
    return (
      <div className="min-h-screen bg-[#040814]">
        <LoginModal
          onClose={() => router.replace("/du")}
          onSuccess={async () => {
            /*
             * LoginModal has already received a successful response.
             * Verify the newly created cookie before displaying the page.
             */
            setAuthStatus("loading");
            await verifySession();
            router.refresh();
          }}
        />
      </div>
    );
  }

  return <>{children}</>;
}