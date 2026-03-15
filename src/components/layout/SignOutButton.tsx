"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { signOut } from "@/lib/auth-client";

/**
 * Client button that calls Better Auth signOut then redirects to home.
 */
export function SignOutButton() {
	const router = useRouter();
	const t = useTranslations("common");

	const handleSignOut = async () => {
		await signOut();
		router.push("/");
	};

	return (
		<button
			type="button"
			onClick={handleSignOut}
			className="bg-transparent border border-border rounded-md px-3 py-[0.35rem] cursor-pointer text-secondary font-body text-[0.8rem] leading-none"
		>
			{t("signOut")}
		</button>
	);
}
