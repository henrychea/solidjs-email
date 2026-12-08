import type { Component } from 'solid-js';
import { GithubIcon, MailIcon } from './icons';

const version = '2.0.1';

export const SiteHeader: Component = () => {
  return (
    <header class="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div class="max-w-[1440px] mx-auto px-gutter-md md:px-gutter-lg h-14 flex items-center justify-between gap-gutter-md">
        <div class="flex items-center gap-gutter-sm min-w-0">
          <span class="inline-flex items-center justify-center w-7 h-7 rounded-base bg-light-primary text-light-on-primary shrink-0">
            <MailIcon class="w-4 h-4" />
          </span>
          <span class="font-headline text-headline-md text-light-on-surface">
            solidjs-email
          </span>
          <span class="hidden sm:inline font-code text-code-sm px-gutter-sm py-0.5 rounded-base bg-light-surface-container-low text-light-primary border border-light-outline-variant">
            v{version}
          </span>
        </div>

        <nav
          aria-label="Primary navigation"
          class="flex items-center gap-gutter-md md:gap-gutter-lg"
        >
          <a
            href="#previewer"
            class="hidden md:inline font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-150"
          >
            Previewer
          </a>
          <a
            href="#components"
            class="hidden md:inline font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-150"
          >
            Components
          </a>
          <a
            href="https://github.com/henrychea/solidjs-email"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-base border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-150"
          >
            <GithubIcon class="w-3.5 h-3.5" />
            <span class="font-label text-label-sm">GitHub</span>
          </a>
        </nav>
      </div>
    </header>
  );
};
