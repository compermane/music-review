'use client';

import { SearchField as HeroUISearchField } from '@heroui/react';
import { type ComponentProps, type JSX } from 'react';

import { createI18n } from '@/components/hoc/create-i18n';

type HeroUISearchFieldInputProps = ComponentProps<
  typeof HeroUISearchField.Input
>;

type BaseSearchFieldInputProps = HeroUISearchFieldInputProps & {
  placeholder?: string;
};

function BaseSearchFieldInput(props: BaseSearchFieldInputProps): JSX.Element {
  return <HeroUISearchField.Input {...props} />;
}

export const SearchField = HeroUISearchField;

export const SearchFieldInput = createI18n(BaseSearchFieldInput, {
  optionalStrings: ['placeholder'],
});
