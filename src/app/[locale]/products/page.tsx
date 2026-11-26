import { permanentRedirect } from "@/i18n/routing";
import { getLocale } from "next-intl/server";

export default async function ProductPage() {
  const locale = await getLocale();
  permanentRedirect({ href: "/products/new", locale });
}
