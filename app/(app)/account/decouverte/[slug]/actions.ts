"use server";

// Les réponses et la reprise reviennent au lecteur du compte, même lorsque
// la découverte a été commencée depuis une page publique.
import { redirect } from "next/navigation";
import { answerDiscovery, startDiscovery } from "@/lib/discovery/attempt";
import { getPublicProgram } from "@/lib/content/catalog";
import { discoveryAuthUrl } from "@/lib/discovery/return-url";

export async function beginDiscovery(slug: string) {
  if (!getPublicProgram(slug)) return;
  const result = await startDiscovery(slug);
  if (result === "unauthenticated") redirect(discoveryAuthUrl("/sign-up", slug));
  redirect(`/account/decouverte/${slug}`);
}

export async function submitDiscoveryAnswer(slug: string, formData: FormData) {
  if (!getPublicProgram(slug)) return;
  const questionId = formData.get("questionId");
  const optionId = formData.get("optionId");
  if (typeof questionId === "string" && typeof optionId === "string") {
    await answerDiscovery(slug, questionId, optionId);
  }
  redirect(`/account/decouverte/${slug}`);
}
