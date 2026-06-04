import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { type JSX, useMemo } from 'react';

interface HeaderItem {
  label: string;
}

const headerItems: HeaderItem[] = [
  {
    label: 'header.navigation.home',
  },
  {
    label: 'header.navigation.crowdfunding',
  },
  {
    label: 'header.navigation.loss',
  },
  {
    label: 'header.navigation.other',
  },
  {
    label: 'header.navigation.contact',
  },
] as const;

export function Header(): JSX.Element {
  const t = useTranslations();

  const items = useMemo(
    () =>
      headerItems.map((item) => <span key={item.label}>{t(item.label)}</span>),
    [t],
  );

  return (
    <nav className="flex flex-row justify-between h-[15vh] bg-red-500">
      <div className="h-full flex flex-row items-center text-white text-3xl gap-4">
        <Image src="/logo_branco.png" alt="Logo" width={75} height={75} />
        <span>{t('header.title')}</span>
      </div>
      <div className="flex flex-row items-center gap-2 text-xl mr-2">
        {items}
      </div>
    </nav>
  );
}
