'use client';

import { Label as HeroUILabel } from '@heroui/react';
import { type ComponentProps, type JSX } from 'react';

import { createI18n } from '@/components/hoc/create-i18n';

type HeroUILabelProps = ComponentProps<typeof HeroUILabel>;

type BaseLabelProps = HeroUILabelProps & {
  children: string;
};

function BaseLabel({ children, ...props }: BaseLabelProps): JSX.Element {
  return <HeroUILabel {...props}>{children}</HeroUILabel>;
}

export const Label = createI18n(BaseLabel, {
  optionalStrings: ['children'],
});
