'use client';

import type { MessageKeys, Messages, NestedKeyOf } from 'next-intl';
import { type ComponentProps, type JSX } from 'react';

import { createI18n } from '@/components/hoc/create-i18n';

export type TextKey = MessageKeys<Messages, NestedKeyOf<Messages>>;

type BaseTextProps = Omit<ComponentProps<'span'>, 'children'> & {
  children: string;
};

function BaseText({ children, ...props }: BaseTextProps): JSX.Element {
  return <span {...props}>{children}</span>;
}

export const Text = createI18n(BaseText, { optionalStrings: ['children'] });
