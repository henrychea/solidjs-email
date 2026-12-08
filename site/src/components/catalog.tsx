import { Button } from '@kobalte/core/button';
import { ToggleGroup } from '@kobalte/core/toggle-group';
import { createMemo, createSignal, For, type Component } from 'solid-js';
import {
  catalog,
  categories,
  type CategoryFilter,
} from '../data/catalog';
import { createClipboard } from '../lib/clipboard';
import { CheckIcon, CopyIcon, SearchIcon } from './icons';

export const Catalog: Component = () => {
  const [category, setCategory] = createSignal<CategoryFilter>('All');
  const [query, setQuery] = createSignal('');
  const { copy, copiedKey } = createClipboard();

  const filtered = createMemo(() => {
    const search = query().trim().toLowerCase();
    return catalog.filter((item) => {
      const inCategory = category() === 'All' || item.category === category();
      const matches =
        search.length === 0 ||
        item.name.toLowerCase().includes(search) ||
        item.description.toLowerCase().includes(search) ||
        item.signature.toLowerCase().includes(search);
      return inCategory && matches;
    });
  });

  return (
    <section
      id="components"
      aria-labelledby="catalog-heading"
      class="flex flex-col gap-gutter-lg scroll-mt-20"
    >
      <div class="flex flex-wrap items-end justify-between gap-gutter-md">
        <div class="flex flex-col gap-gutter-xs">
          <h2
            id="catalog-heading"
            class="font-headline text-headline-lg text-light-on-surface"
          >
            Component Catalog
          </h2>
          <p class="font-body text-body-md text-light-on-surface-variant">
            Table-safe SolidJS primitives with inline styles and Outlook VML
            fallbacks.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-gutter-sm">
          <div class="relative">
            <label for="catalog-search" class="sr-only">
              Filter components
            </label>
            <SearchIcon class="pointer-events-none absolute left-gutter-sm top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-light-on-surface-variant" />
            <input
              id="catalog-search"
              type="search"
              placeholder="Filter primitives..."
              value={query()}
              onInput={(event) => setQuery(event.currentTarget.value)}
              class="w-52 pl-8 pr-gutter-md py-gutter-xs rounded-base border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
            />
          </div>

          <ToggleGroup
            multiple={false}
            value={category()}
            onChange={(value) => {
              if (value) setCategory(value as CategoryFilter);
            }}
            aria-label="Category filters"
            class="flex flex-wrap items-center gap-gutter-xs"
          >
            <For each={categories}>
              {(item) => (
                <ToggleGroup.Item
                  value={item}
                  class="cursor-pointer px-gutter-md py-gutter-xs rounded-base font-label text-label-sm text-light-on-surface-variant bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low aria-pressed:bg-light-primary aria-pressed:text-light-on-primary aria-pressed:border-light-primary transition-colors duration-150"
                >
                  {item === 'All' ? `All (${catalog.length})` : item}
                </ToggleGroup.Item>
              )}
            </For>
          </ToggleGroup>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
        <For each={filtered()}>
          {(item) => (
            <article class="h-full rounded-base bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div class="flex flex-col gap-gutter-sm">
                <header class="flex items-center justify-between gap-gutter-sm">
                  <h3 class="font-code text-code-md text-light-primary">
                    &lt;{item.name}&gt;
                  </h3>
                  <span class="font-label text-label-sm px-gutter-sm py-gutter-xs rounded-base bg-light-surface-container-low text-light-on-surface-variant">
                    {item.category}
                  </span>
                </header>
                <p class="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </div>
              <footer class="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                <span class="font-code text-code-sm text-light-on-surface-variant truncate">
                  {item.signature}
                </span>
                <Button
                  type="button"
                  onClick={() => copy(item.name, item.snippet)}
                  class="shrink-0 cursor-pointer inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-primary hover:text-light-secondary transition-colors duration-150"
                >
                  {copiedKey() === item.name ? (
                    <CheckIcon class="w-3.5 h-3.5" />
                  ) : (
                    <CopyIcon class="w-3.5 h-3.5" />
                  )}
                  <span>
                    {copiedKey() === item.name ? 'Copied!' : 'Copy JSX'}
                  </span>
                </Button>
              </footer>
            </article>
          )}
        </For>
      </div>

      {filtered().length === 0 ? (
        <p class="font-body text-body-md text-light-on-surface-variant">
          No primitives match that filter.
        </p>
      ) : null}
    </section>
  );
};
