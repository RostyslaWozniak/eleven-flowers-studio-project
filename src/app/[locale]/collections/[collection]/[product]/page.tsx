import { ContactSection } from "@/app/_components/sections";
import { NotFoundSection } from "@/app/_components/sections/not-found-section";
import { capitalizeString, validateLang } from "@/lib/utils";
import { getTranslations } from "next-intl/server";
import { api } from "@/trpc/server";
import { CollectionLinksSection } from "@/features/collections/components/sections/collection-links.section";
import { ProductHero } from "@/features/products/components/product-hero";
import { SectionWrapper } from "@/components/section-wrapper";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { SectionHeading } from "@/components/section-heading";
import { ProductsView } from "@/features/products/components/products-view";
import { getProducts } from "@/features/products/cache/get-products";
import { ProductSchema } from "@/server/modules/product/product.schema";

export const dynamic = "force-static";

async function getProductSafe(slug: string) {
  const parsed = ProductSchema.getProductBySlug.safeParse({ slug });
  if (!parsed.success) return null;

  return api.public.products.getBySlug(parsed.data); // ProductDTO | null
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string; product: string; locale: string }>;
}) {
  const { product: productSlug, locale } = await params;

  const lang = validateLang(locale);

  const [product, notFoundTranslation, t] = await Promise.all([
    getProductSafe(productSlug),
    getTranslations("not_found"),
    getTranslations({
      locale: lang,
      namespace: "collection_page",
    }),
  ]);

  if (!product) {
    return {
      title: "404 " + notFoundTranslation("product_not_found"),
      description: notFoundTranslation("product_not_found"),
    };
  }

  return {
    title: `${capitalizeString(product.name)} - ${t("metadata.title")}`,
    description: `${product.name} -${t("metadata.title")} - ${t("metadata.description")}`,
    openGraph: {
      images: product.images,
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ product: string; locale: string }>;
}) {
  const { product: productSlug, locale } = await params;

  const lang = validateLang(locale);

  const product = await getProductSafe(productSlug);

  if (!product) {
    return <NotFoundSection />;
  }

  const [{ products: relatedProducts }, tProduct] = await Promise.all([
    getProducts({
      locale: lang,
      productId: product.id,
      collectionSlug: product.collection?.slug ?? undefined,
    }),
    getTranslations("product"),
  ]);

  return (
    <>
      <ProductHero product={product} />

      {relatedProducts.length > 0 && (
        <SectionWrapper>
          <MaxWidthWrapper>
            <SectionHeading
              title={tProduct("related_products")}
              showMoreHref="/products/new"
            />

            <ProductsView products={relatedProducts} />
          </MaxWidthWrapper>
        </SectionWrapper>
      )}
      <CollectionLinksSection />
      <ContactSection />
    </>
  );
}
