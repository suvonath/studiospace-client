import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { RequireAuth } from "@/components/auth/require-auth";
import EditStudioForm from "@/components/studios/edit-studio-form";

export const metadata: Metadata = {
  title: "Edit listing | StudioSpace",
};

const OBJECT_ID = /^[0-9a-f]{24}$/i;

export default async function EditStudioPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!id || !OBJECT_ID.test(id)) {
    notFound();
  }

  return (
    <RequireAuth>
      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#C87545]">
          Host with us
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          Edit your listing
        </h1>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          Update the details renters see. Price and availability changes apply
          immediately.
        </p>

        <div className="mt-9 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <EditStudioForm id={id} />
        </div>
      </div>
    </RequireAuth>
  );
}
