import { getCollaborateurs } from "@/lib/data";
import { PageHeader } from "@/components/ui/PageHeader";
import { CollaborateursTable } from "@/components/collaborateurs/CollaborateursTable";

export default async function CollaborateursPage() {
  const list = await getCollaborateurs();
  return (
    <div className="space-y-5">
      <PageHeader
        title="Collaborateurs"
        description="Tableau d'équipe — recherchez, filtrez et gérez les collaborateurs répartis dans 4 pays. Cliquez sur une ligne pour ouvrir le profil complet."
      />
      <CollaborateursTable collaborateurs={list} />
    </div>
  );
}
