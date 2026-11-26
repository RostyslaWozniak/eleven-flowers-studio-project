import { type Metadata } from "next";
import { NotFoundSection } from "@/app/_components/sections/not-found-section";
import { validateLang } from "@/lib/utils";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const lang = validateLang(locale);
  const notFoundTranslation = await getTranslations({
    locale: lang,
    namespace: "not_found",
  });

  return {
    title: "404 - " + notFoundTranslation("product_not_found"),
    description: notFoundTranslation("product_not_found"),
  };
}
export default function NotFound() {
  return <NotFoundSection />;
}
