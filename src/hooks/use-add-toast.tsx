'use client';

import { toast } from '@heroui/react';
import { useCallback } from 'react';

import { Text, type TextKey } from '@/components/layout/text';

type ToastVariant = 'default' | 'accent' | 'success' | 'warning' | 'danger';

export function useAddToast() {
  return useCallback(
    (content: {
      title: TextKey;
      description?: TextKey;
      variant?: ToastVariant;
    }) => {
      toast(<Text>{content.title}</Text>, {
        description:
          content.description !== undefined ? (
            <Text>{content.description}</Text>
          ) : undefined,
        variant: content.variant,
      });
    },
    [],
  );
}
