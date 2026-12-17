"use client";

import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";

export function LogoutButton() {
  const { signOut } = useAuth();
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    setIsSigningOut(true);
    try {
      await signOut();
      router.replace("/login");
      router.refresh();
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <Button variant="destructive" onClick={handleSignOut} disabled={isSigningOut}>
      {isSigningOut ? (
        <>
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          Signing out...
        </>
      ) : (
        "Sign out"
      )}
    </Button>
  );
}
