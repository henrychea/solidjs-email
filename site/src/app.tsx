import type { Component } from 'solid-js';
import { Catalog } from './components/catalog';
import { Hero } from './components/hero';
import { Previewer } from './components/previewer';
import { SiteFooter } from './components/site-footer';
import { SiteHeader } from './components/site-header';

export const App: Component = () => {
  return (
    <div class="min-h-screen flex flex-col">
      <SiteHeader />
      <main class="flex-1 w-full max-w-[1440px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <Hero />
        <Previewer />
        <Catalog />
      </main>
      <SiteFooter />
    </div>
  );
};
