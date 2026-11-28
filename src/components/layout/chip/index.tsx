'use client';

import { Chip as HeroUIChip } from '@heroui/react';
import { type ComponentProps, type JSX } from 'react';

import { createI18n } from '@/components/hoc/create-i18n';

type HeroUIChipProps = ComponentProps<typeof HeroUIChip>;

type BaseChipProps = HeroUIChipProps & {
  children: string;
};

function BaseChip({ children, ...props }: BaseChipProps): JSX.Element {
  return <HeroUIChip {...props}>{children}</HeroUIChip>;
}

export const Chip = createI18n(BaseChip, {
  optionalStrings: ['children'],
});
