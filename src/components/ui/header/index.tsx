'use client';

import Image from 'next/image';
import { type JSX } from 'react';

import { Text } from '@/components/layout/text';

const headerItems = [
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
  return (
    <nav className="flex flex-row justify-between h-[15vh] bg-red-500">
      <div className="h-full flex flex-row items-center text-white text-3xl gap-4">
        <Image src="/logo_branco.png" alt="Logo" width={75} height={75} />
        <Text>header.title</Text>
      </div>
      <div className="flex flex-row items-center gap-2 text-xl mr-2">
        {headerItems.map((item) => (
          <Text key={item.label}>{item.label}</Text>
        ))}
      </div>
    </nav>
  );
}
