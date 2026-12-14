// La connexion permet de conserver une découverte ; seule une période d'essai
// active, un droit payé ou le rôle administrateur ouvre l'espace de préparation.
import { cache } from "react";
import { redirect } from "next/navigation";

import { getAccessiblePrograms } from "@/lib/auth/has-program-access";
import { getCurrentSession } from "@/lib/auth/get-current-session";
import { isActiveAdmin } from "@/lib/auth/is-active-admin";

export const hasPreparationAccess = cache(async (userId: string) => {
  if (await isActiveAdmin(userId)) return true;
  return (await getAccessiblePrograms(userId)).length > 0;
});

export async function requirePreparationAccess() {
  const session = await getCurrentSession();
  if (!session) redirect("/sign-in");
  if (!(await hasPreparationAccess(session.user.id)))
    redirect("/account/abonnement?acces=necessaire");
  return session;
}
