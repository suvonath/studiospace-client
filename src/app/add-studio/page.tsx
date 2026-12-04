import type { Metadata } from "next";
import { RequireAuth } from "@/components/auth/require-auth";
import StudioForm from "@/components/studios/studio-form";

export const metadata: Metadata = {
  title: "List your studio | StudioSpace",
  description: "Publish a creative studio and start taking bookings.",
};

export default function AddStudioPage() {
  return (
    <RequireAuth>
      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#C87545]">
          Host with us
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          List your studio
        </h1>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          Share your space with filmmakers, photographers and musicians. You can
          edit everything later from My Listings.
        </p>

        <div className="mt-9 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <StudioForm />
        </div>
      </div>
    </RequireAuth>
  );
}
