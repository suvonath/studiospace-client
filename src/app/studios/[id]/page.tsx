import { notFound } from "next/navigation";
import type { Metadata } from "next";
import StudioDetail from "@/components/studios/studio-detail";

export const metadata: Metadata = {
  title: "Studio details | StudioSpace",
};

const OBJECT_ID = /^[0-9a-f]{24}$/i;

export default async function StudioPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Malformed ids fall through to the custom 404 page.
  if (!id || !OBJECT_ID.test(id)) {
    notFound();
  }

  return <StudioDetail id={id} />;
}
