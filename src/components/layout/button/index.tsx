'use client';

import { Button as HeroUIButton } from '@heroui/react';
import { type ComponentProps, type JSX } from 'react';

import { createI18n } from '@/components/hoc/create-i18n';

type HeroUIButtonProps = ComponentProps<typeof HeroUIButton>;

type BaseButtonProps = HeroUIButtonProps & {
  children: string;
};

function BaseButton({ children, ...props }: BaseButtonProps): JSX.Element {
  return <HeroUIButton {...props}>{children}</HeroUIButton>;
}

export const Button = createI18n(BaseButton, {
  optionalStrings: ['children'],
});
