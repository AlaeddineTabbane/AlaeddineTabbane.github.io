'use client';
import { useSearchParams } from 'next/navigation';
import type { ComponentProps } from 'react';
import { WritingList } from '@/components/WritingList';

/** Reads `?tag=` in the browser. The site is static, so the server cannot see the query string. */
export function WritingListFromUrl(props: Omit<ComponentProps<typeof WritingList>, 'tagParam'>) {
  const params = useSearchParams();
  return <WritingList {...props} tagParam={params.get('tag')} />;
}
