import { MaxWidthWrapper } from "../max-width-wrapper";
import { Logo2 } from "../ui/logo";
import { Text } from "../ui/typography";
import { Instagram } from "../ui/icons";
import { Separator } from "../ui/separator";
import { useTranslations } from "next-intl";
import { SubscribeForm } from "./subscribe-form";
import { Link } from "@/i18n/routing";
import { useBusinessData } from "@/data/lib/use-business-data";
import { MailIcon, PhoneIcon } from "lucide-react";

export function Footer() {
  const t = useTranslations("footer");

  const tNav = useTranslations("navigation");

  const bussinessData = useBusinessData();
  return (
    <footer className="relative bg-card">
      <MaxWidthWrapper className="max-w-[1600px]">
        <div className="grid grid-cols-1 gap-12 pb-10 pt-20 md:grid-cols-2 lg:grid-cols-5">
          <div className="flex h-full flex-col gap-12 pr-8 lg:col-span-2 xl:flex-row">
            <div className="max-w-32 md:hidden xl:block">
              <Logo2 />
            </div>
            <div className="max-w-md">
              <SubscribeForm />
            </div>
          </div>
          <div>
            <h4 className="mb-2 text-lg font-bold text-primary/80">
              {t("links")}
            </h4>
            <ul>
              <li>
                <Link href="/" className="hover:text-primary hover:underline">
                  {tNav("home")}
                </Link>
              </li>
              <li>
                <Link
                  href="/bouquets"
                  className="hover:text-primary hover:underline"
                >
                  {tNav("bouquets")}
                </Link>
              </li>
              <li>
                <Link
                  href="/gifts"
                  className="hover:text-primary hover:underline"
                >
                  {tNav("gifts")}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-primary hover:underline"
                >
                  {tNav("contact")}
                </Link>
              </li>
            </ul>
          </div>
          <div className="">
            <h4 className="mb-2 text-lg font-bold text-primary/80">
              {t("socials")}
            </h4>
            <ul className="flex flex-col items-start gap-2">
              <li>
                <Link
                  target="_blank"
                  href="https://www.instagram.com/eleven_flowers.pl/"
                  className="flex items-center gap-2 hover:text-primary hover:underline"
                >
                  <Instagram className="text-primary" />

                  <p className="hover:text-primary">@eleven_flowers.pl</p>
                </Link>
              </li>
              <li>
                <Link
                  target="_blank"
                  href={`mailto:${bussinessData.email.contact}`}
                  className="flex items-center gap-2 hover:text-primary hover:underline"
                >
                  <MailIcon className="text-primary" />
                  <p className="hover:text-primary">
                    {bussinessData.email.contact}
                  </p>
                </Link>
              </li>
              <li>
                <Link
                  target="_blank"
                  href={`tel:${bussinessData.phone.replaceAll(" ", "")}`}
                  className="flex items-center gap-2 hover:underline"
                >
                  <PhoneIcon className="text-primary" />
                  <p className="hover:text-primary">{bussinessData.phone}</p>
                </Link>
              </li>
            </ul>
          </div>
          <div className="">
            <h4 className="mb-2 text-lg font-bold text-primary/80">
              {t("company_data.title")}
            </h4>
            <address className="space-y-1 text-sm not-italic">
              <p>{bussinessData.name}</p>
              <p className="">{bussinessData.address} </p>
              <p className="">
                {bussinessData.postalCode} {bussinessData.city}
              </p>
              <p>
                {t("company_data.tax_id")}: {bussinessData.taxId}
              </p>
            </address>
          </div>
        </div>
        {/* SEPARATOR */}
        <div className="mx-auto max-w-[1600px]">
          <Separator />
        </div>
        <div className="flex flex-col-reverse items-center justify-between py-2 text-center md:flex-row md:py-4">
          <Text size="sm">
            © {new Date().getFullYear()} Eleven Flowers Studio. {t("rights")}
          </Text>
          <Link
            href="/policy-privacy"
            className="mb-2 text-sm hover:text-primary hover:underline md:mb-0"
          >
            {t("policy")}
          </Link>
        </div>
      </MaxWidthWrapper>
    </footer>
  );
}
