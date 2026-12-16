import { redirect } from "next/navigation";

export default async function LegacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  redirect(`/${(await params).lang}#experience`);
}
