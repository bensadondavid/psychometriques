import { redirect } from "next/navigation";
// Preserve bookmarks for the combined language page.
export default function Languages() {
  redirect("/examens#langues");
}
