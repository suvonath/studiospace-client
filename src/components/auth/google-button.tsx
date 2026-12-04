"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { api, errorMessage } from "@/lib/api";
import { Button } from "@/components/ui/button";

function GoogleGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.08-1.92 3.27-4.74 3.27-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.76c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
      />
    </svg>
  );
}

/**
 * Starts the Google OAuth flow (BetterAuth) and follows it to Google and back.
 * `callbackURL` is resolved against the client origin by the auth server.
 */
export function GoogleButton({
  callbackURL = "/",
  label = "Continue with Google",
}: {
  callbackURL?: string;
  label?: string;
}) {
  const [pending, setPending] = useState(false);

  const handleGoogle = async () => {
    setPending(true);
    try {
      const res = await api<{ url?: string }>("/api/auth/sign-in/social", {
        method: "POST",
        body: { provider: "google", callbackURL, disableRedirect: true },
      });

      if (res.url) {
        window.location.href = res.url;
        return;
      }

      throw new Error("Could not start Google sign-in");
    } catch (error) {
      toast.error(errorMessage(error, "Google sign-in is unavailable right now"));
      setPending(false);
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      className="w-full gap-2"
      onClick={handleGoogle}
      disabled={pending}
    >
      {pending ? <Loader2 className="animate-spin" /> : <GoogleGlyph />}
      {label}
    </Button>
  );
}
