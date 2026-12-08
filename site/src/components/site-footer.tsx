import type { Component } from 'solid-js';

export const SiteFooter: Component = () => {
  return (
    <footer class="border-t border-light-outline-variant">
      <div class="max-w-[1440px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm">
        <p class="font-body text-body-sm text-light-on-surface-variant">
          MIT licensed. Built with SolidJS, Kobalte, and Tailwind CSS.
        </p>
        <nav aria-label="Footer" class="flex items-center gap-gutter-md">
          <a
            href="https://www.npmjs.com/package/@solidjs-email/main"
            target="_blank"
            rel="noopener noreferrer"
            class="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150"
          >
            npm
          </a>
          <a
            href="https://github.com/henrychea/solidjs-email"
            target="_blank"
            rel="noopener noreferrer"
            class="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150"
          >
            GitHub
          </a>
          <a
            href="https://github.com/henrychea/solidjs-email/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            class="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150"
          >
            License
          </a>
        </nav>
      </div>
    </footer>
  );
};
