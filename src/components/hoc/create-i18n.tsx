'use client';

import { useTranslations } from 'next-intl';
import { type ComponentType, type JSX } from 'react';

type StringKeys<T> = {
  [K in keyof T]-?: NonNullable<T[K]> extends string ? K : never;
}[keyof T] &
  string;

interface CreateI18nOptions<T> {
  optionalStrings?: readonly StringKeys<T>[];
}

export function createI18n<T extends object>(
  Component: ComponentType<T>,
  options: CreateI18nOptions<T>,
): ComponentType<T> {
  function WithI18n(props: T): JSX.Element {
    const t = useTranslations();
    const translatedProps: T = { ...props };

    for (const key of options.optionalStrings ?? []) {
      const value: unknown = props[key];

      if (typeof value === 'string') {
        const messageKey = value as Parameters<typeof t>[0];

        Object.assign(translatedProps, {
          [key]: t.has(messageKey) ? t(messageKey) : value,
        });
      }
    }

    return <Component {...translatedProps} />;
  }

  WithI18n.displayName = `withI18n(${Component.displayName ?? 'Component'})`;

  return WithI18n;
}
