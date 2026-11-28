'use client';

import { type JSX, type SyntheticEvent, useCallback, useState } from 'react';

import { Button } from '@/components/layout/button';
import { Form } from '@/components/layout/form';
import {
  SearchField,
  SearchFieldInput,
} from '@/components/layout/search-field';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isSearching: boolean;
}

export default function SearchBar({
  onSearch,
  isSearching,
}: SearchBarProps): JSX.Element {
  const [query, setQuery] = useState('');

  const handleSubmit = useCallback(
    (event: SyntheticEvent<HTMLFormElement>) => {
      event.preventDefault();
      onSearch(query);
    },
    [onSearch, query],
  );

  return (
    <Form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-xl flex-col gap-3"
    >
      <SearchField value={query} onChange={setQuery} className="w-full">
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchFieldInput
            className="w-full placeholder:text-field-placeholder"
            placeholder="search.placeholder"
          />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>
      <Button type="submit" isDisabled={isSearching} className="self-end">
        {isSearching ? 'search.submitting' : 'search.submit'}
      </Button>
    </Form>
  );
}
