import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/shared/i18n/routing";
import { OverviewPage } from "@/views/overview/ui/overview-page";

export default async function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  return <OverviewPage />;
}
