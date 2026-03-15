import { cookies } from "next/headers";
import type { Locale } from "@/config/project";
import { isValidLocale, project } from "@/config/project";
import EnDocs from "@/content/docs/en.mdx";
import ArDocs from "@/content/docs/ar.mdx";
import UrDocs from "@/content/docs/ur.mdx";
import HiDocs from "@/content/docs/hi.mdx";

const localeContent: Record<Locale, React.ComponentType> = {
	en: EnDocs,
	ar: ArDocs,
	ur: UrDocs,
	hi: HiDocs,
};

export default async function DocsPage() {
	const cookieStore = await cookies();
	const raw = cookieStore.get("locale")?.value ?? "";
	const locale: Locale = isValidLocale(raw) ? raw : project.defaultLocale;
	const Content = localeContent[locale];
	return <Content />;
}
