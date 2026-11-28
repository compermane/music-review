'use client';

import { Card as HeroUICard } from '@heroui/react';
import { type ComponentProps, type JSX, type ReactNode } from 'react';

import { createI18n } from '@/components/hoc/create-i18n';

type HeroUICardTitleProps = ComponentProps<typeof HeroUICard.Title>;

type BaseCardTitleProps = HeroUICardTitleProps & {
  children: string;
};

function BaseCardTitle({
  children,
  ...props
}: BaseCardTitleProps): JSX.Element {
  return <HeroUICard.Title {...props}>{children}</HeroUICard.Title>;
}

type HeroUICardDescriptionProps = ComponentProps<typeof HeroUICard.Description>;

type BaseCardDescriptionProps = HeroUICardDescriptionProps & {
  children: string;
};

function BaseCardDescription({
  children,
  ...props
}: BaseCardDescriptionProps): JSX.Element {
  return <HeroUICard.Description {...props}>{children}</HeroUICard.Description>;
}

type CardRootProps = ComponentProps<typeof HeroUICard> & {
  children: ReactNode;
};

function BaseCard({ children, ...props }: CardRootProps): JSX.Element {
  return <HeroUICard {...props}>{children}</HeroUICard>;
}

export const CardRoot = BaseCard;
export const CardHeader = HeroUICard.Header;
export const CardContent = HeroUICard.Content;
export const CardFooter = HeroUICard.Footer;

export const CardTitle = createI18n(BaseCardTitle, {
  optionalStrings: ['children'],
});

export const CardDescription = createI18n(BaseCardDescription, {
  optionalStrings: ['children'],
});

export const Card = Object.assign(CardRoot, {
  Root: CardRoot,
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
});
