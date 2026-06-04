import Image from "next/image";
import { useTranslations } from "next-intl";
import type { JSX } from "react";

export function Header(): JSX.Element {
  const t = useTranslations()
  return (
    <nav className="flex flex-row justify-between h-[15vh] bg-red-500">
      <div className="h-full flex flex-row items-center text-white text-3xl gap-4">
        <Image
          src="/logo_branco.png"
          alt="Logo"
          width={75}
          height={75}
        />
        <span>{t("header.title")}</span>
      </div>
      <div className="flex flex-row items-center gap-2 text-xl mr-2">
        <span>{t("header.navigation.home")}</span>
        <span>{t("header.navigation.crowdfunding")}</span>
        <span>{t("header.navigation.loss")}</span>
        <span>{t("header.navigation.other")}</span>
        <span>{t("header.navigation.contact")}</span>
      </div>
    </nav>
  )
}
