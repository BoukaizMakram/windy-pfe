import { Shell } from "@/components/layout/Shell";
import { getCollaborateurs, getEntretiens } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collaborateurs, entretiens] = await Promise.all([
    getCollaborateurs(),
    getEntretiens(),
  ]);

  const counts = {
    collaborateurs: collaborateurs.length,
    entretiens: entretiens.length,
    demandes: 3,
    integrations: collaborateurs.filter((c) => c.statut === "En formation").length,
  };

  return <Shell counts={counts}>{children}</Shell>;
}
