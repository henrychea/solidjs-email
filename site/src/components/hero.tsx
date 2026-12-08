import { Button } from '@kobalte/core/button';
import { Tabs } from '@kobalte/core/tabs';
import { createSignal, For, type Component } from 'solid-js';
import { createClipboard } from '../lib/clipboard';
import type { PackageManager } from '../types';
import { CheckIcon, CopyIcon } from './icons';

const managers: PackageManager[] = ['npm', 'pnpm', 'bun', 'yarn'];

const commands: Record<PackageManager, string> = {
  npm: 'npm install @solidjs-email/main solid-js',
  pnpm: 'pnpm add @solidjs-email/main solid-js',
  bun: 'bun add @solidjs-email/main solid-js',
  yarn: 'yarn add @solidjs-email/main solid-js',
};

export const Hero: Component = () => {
  const [manager, setManager] = createSignal<PackageManager>('npm');
  const { copy, copiedKey } = createClipboard();

  return (
    <section class="grid grid-cols-1 lg:grid-cols-[1fr_460px] items-end gap-gutter-lg md:gap-gutter-xl pb-gutter-lg md:pb-gutter-xl border-b border-light-outline-variant">
      <div class="flex flex-col gap-gutter-sm">
        <h1 class="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
          Build and preview emails with SolidJS.
        </h1>
        <p class="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
          Zero-overhead JSX primitives that compile to table-safe HTML across
          Gmail, Apple Mail, and Outlook.
        </p>
      </div>

      <div class="w-full rounded-base border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-sm">
        <div class="flex items-center justify-between gap-gutter-sm">
          <Tabs
            value={manager()}
            onChange={(value) =>
              setManager((value ?? 'npm') as PackageManager)
            }
          >
            <Tabs.List
              aria-label="Package manager"
              class="inline-flex items-center gap-gutter-xs"
            >
              <For each={managers}>
                {(item) => (
                  <Tabs.Trigger
                    value={item}
                    class="cursor-pointer px-gutter-sm py-gutter-xs rounded-base font-code text-code-sm text-light-on-surface-variant aria-selected:bg-light-primary aria-selected:text-light-on-primary hover:bg-light-surface-container-low aria-selected:hover:bg-light-primary transition-colors duration-150"
                  >
                    {item}
                  </Tabs.Trigger>
                )}
              </For>
            </Tabs.List>
          </Tabs>
          <span class="font-label text-label-sm text-light-on-surface-variant">
            CLI &amp; Primitives
          </span>
        </div>

        <div class="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm rounded-base bg-code-surface text-on-code-surface">
          <code class="font-code text-code-md truncate">
            {commands[manager()]}
          </code>
          <Button
            type="button"
            onClick={() => copy('install', commands[manager()])}
            class="shrink-0 cursor-pointer inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-base bg-light-primary-container text-light-on-primary-container hover:bg-accent transition-colors duration-150"
          >
            {copiedKey() === 'install' ? (
              <CheckIcon class="w-3.5 h-3.5" />
            ) : (
              <CopyIcon class="w-3.5 h-3.5" />
            )}
            <span class="font-label text-label-sm">
              {copiedKey() === 'install' ? 'Copied!' : 'Copy'}
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
};
