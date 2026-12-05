import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/shared/i18n/routing";
import { SectionStubPage } from "@/views/section-stub/ui/section-stub-page";

export default async function Page({
  params,
}: PageProps<"/[locale]/experience">) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  return <SectionStubPage section="experience" />;
}
