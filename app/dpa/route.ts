import { redirect } from "next/navigation";
import { empresa } from "@/data/empresa";

/* O cadastro da plataforma linka /dpa neste domínio. */
export function GET() {
  redirect(empresa.dpa);
}
