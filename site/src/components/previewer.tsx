import { Button } from '@kobalte/core/button';
import { Tabs } from '@kobalte/core/tabs';
import { ToggleGroup } from '@kobalte/core/toggle-group';
import { createMemo, createSignal, For, type Component } from 'solid-js';
import previews from 'virtual:email-previews';
import { createClipboard } from '../lib/clipboard';
import type { PreviewView, Viewport } from '../types';
import {
  CampaignIcon,
  CheckIcon,
  CopyIcon,
  DesktopIcon,
  LockIcon,
  MobileIcon,
  UsersIcon,
  ChartIcon,
} from './icons';

const icons: Record<string, Component<{ class?: string }>> = {
  'password-reset': LockIcon,
  'team-invite': UsersIcon,
  'usage-alert': ChartIcon,
  changelog: CampaignIcon,
};

export const Previewer: Component = () => {
  const [activeId, setActiveId] = createSignal(previews[0]?.id ?? '');
  const [view, setView] = createSignal<PreviewView>('preview');
  const [viewport, setViewport] = createSignal<Viewport>('desktop');
  const [frameHeight, setFrameHeight] = createSignal(520);
  const { copy, copiedKey } = createClipboard();
  let frame: HTMLIFrameElement | undefined;
  let observer: ResizeObserver | undefined;

  const measureFrame = () => {
    const height = frame?.contentDocument?.body?.scrollHeight;
    if (height && Math.abs(height + 2 - frameHeight()) > 1) {
      setFrameHeight(height + 2);
    }
  };

  const observeFrame = () => {
    observer?.disconnect();
    const body = frame?.contentDocument?.body;
    if (!body) return;
    observer = new ResizeObserver(measureFrame);
    observer.observe(body);
    measureFrame();
  };

  const changeViewport = (value: Viewport) => {
    setViewport(value);
    window.setTimeout(measureFrame, 120);
  };

  const active = createMemo(
    () => previews.find((preview) => preview.id === activeId()) ?? previews[0]!,
  );

  const copyLabel = createMemo(() =>
    view() === 'jsx' ? 'Copy JSX' : 'Copy HTML',
  );

  return (
    <section
      id="previewer"
      aria-labelledby="previewer-heading"
      class="flex flex-col gap-gutter-md scroll-mt-20"
    >
      <div class="flex flex-wrap items-center justify-between gap-gutter-md">
        <div class="flex flex-wrap items-center gap-gutter-sm min-w-0">
          <h2
            id="previewer-heading"
            class="font-headline text-headline-lg text-light-on-surface shrink-0"
          >
            Template Previewer
          </h2>
          <span class="font-code text-code-sm px-gutter-sm py-gutter-xs rounded-base bg-light-surface-container-low text-light-primary border border-light-outline-variant truncate">
            {active().file}
          </span>
        </div>

        <div class="flex flex-wrap items-center gap-gutter-sm">
          <Tabs
            value={view()}
            onChange={(value) => setView(value as PreviewView)}
          >
            <Tabs.List
              aria-label="Preview modes"
              class="inline-flex items-center gap-gutter-xs p-gutter-xs rounded-base bg-light-surface-container-low border border-light-outline-variant"
            >
              <Tabs.Trigger
                value="preview"
                class="cursor-pointer px-gutter-md py-gutter-xs rounded-base font-label text-label-sm text-light-on-surface-variant aria-selected:bg-light-surface-container-lowest aria-selected:text-light-primary aria-selected:border aria-selected:border-light-outline-variant hover:text-light-on-surface transition-colors duration-150"
              >
                Preview
              </Tabs.Trigger>
              <Tabs.Trigger
                value="jsx"
                class="cursor-pointer px-gutter-md py-gutter-xs rounded-base font-label text-label-sm text-light-on-surface-variant aria-selected:bg-light-surface-container-lowest aria-selected:text-light-primary aria-selected:border aria-selected:border-light-outline-variant hover:text-light-on-surface transition-colors duration-150"
              >
                SolidJSX
              </Tabs.Trigger>
              <Tabs.Trigger
                value="html"
                class="cursor-pointer px-gutter-md py-gutter-xs rounded-base font-label text-label-sm text-light-on-surface-variant aria-selected:bg-light-surface-container-lowest aria-selected:text-light-primary aria-selected:border aria-selected:border-light-outline-variant hover:text-light-on-surface transition-colors duration-150"
              >
                HTML
              </Tabs.Trigger>
            </Tabs.List>
          </Tabs>

          <ToggleGroup
            multiple={false}
            value={viewport()}
            onChange={(value) =>
              changeViewport((value ?? 'desktop') as Viewport)
            }
            aria-label="Preview viewport"
            class="inline-flex items-center gap-gutter-xs p-gutter-xs rounded-base bg-light-surface-container-low border border-light-outline-variant"
          >
            <ToggleGroup.Item
              value="desktop"
              class="cursor-pointer inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-base font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface aria-pressed:bg-light-surface-container-lowest aria-pressed:text-light-primary aria-pressed:border aria-pressed:border-light-outline-variant transition-colors duration-150"
            >
              <DesktopIcon class="w-3.5 h-3.5" />
              600px
            </ToggleGroup.Item>
            <ToggleGroup.Item
              value="mobile"
              class="cursor-pointer inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-base font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface aria-pressed:bg-light-surface-container-lowest aria-pressed:text-light-primary aria-pressed:border aria-pressed:border-light-outline-variant transition-colors duration-150"
            >
              <MobileIcon class="w-3.5 h-3.5" />
              375px
            </ToggleGroup.Item>
          </ToggleGroup>

          <Button
            type="button"
            onClick={() =>
              copy(
                'template',
                view() === 'jsx' ? active().jsx : active().html,
              )
            }
            class="cursor-pointer inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-base bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150"
          >
            {copiedKey() === 'template' ? (
              <CheckIcon class="w-3.5 h-3.5" />
            ) : (
              <CopyIcon class="w-3.5 h-3.5" />
            )}
            <span class="font-label text-label-lg">
              {copiedKey() === 'template' ? 'Copied!' : copyLabel()}
            </span>
          </Button>
        </div>
      </div>

      <div class="rounded-base border border-light-outline-variant bg-light-surface-container-lowest grid grid-cols-1 lg:grid-cols-[240px_1fr] overflow-hidden">
        <aside class="bg-light-surface-container-low border-b lg:border-b-0 lg:border-r border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
          <h3 class="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant px-gutter-xs">
            Templates ({previews.length})
          </h3>
          <ToggleGroup
            multiple={false}
            value={activeId()}
            onChange={(value) => {
            if (value) {
              setActiveId(value);
              setFrameHeight(420);
            }
          }}
            aria-label="Email templates"
            class="flex flex-col gap-gutter-xs"
          >
            <For each={previews}>
              {(preview) => {
                const Icon = icons[preview.id] ?? LockIcon;
                return (
                  <ToggleGroup.Item
                    value={preview.id}
                    class="group w-full cursor-pointer text-left px-gutter-sm py-gutter-sm rounded-base flex items-center justify-between gap-gutter-sm text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface aria-pressed:bg-light-surface-container-lowest aria-pressed:text-light-primary aria-pressed:border aria-pressed:border-light-outline-variant transition-colors duration-150"
                  >
                    <span class="flex items-center gap-gutter-sm min-w-0">
                      <Icon class="w-4 h-4 shrink-0 group-aria-pressed:text-accent" />
                      <span class="font-label text-label-lg truncate">
                        {preview.title}
                      </span>
                    </span>
                    <span class="font-code text-code-sm text-light-on-surface-variant">
                      .tsx
                    </span>
                  </ToggleGroup.Item>
                );
              }}
            </For>
          </ToggleGroup>
        </aside>

        <div class="flex flex-col min-w-0">
          <div class="bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-md md:px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
            <div class="flex flex-wrap items-center gap-gutter-sm min-w-0">
              <span class="font-label text-label-sm text-light-on-surface-variant">
                Subject:
              </span>
              <span class="font-title text-title-sm text-light-on-surface">
                {active().subject}
              </span>
            </div>
            <div class="flex flex-wrap items-center gap-gutter-md">
              <span class="font-code text-code-sm text-light-on-surface-variant">
                From: {active().from}
              </span>
              <span class="font-code text-code-sm text-light-on-surface-variant">
                To: {active().to}
              </span>
            </div>
          </div>

          <Tabs value={view()} onChange={(value) => setView(value as PreviewView)}>
            <Tabs.Content
              value="preview"
              class="p-gutter-md md:p-gutter-xl bg-light-surface-container-low flex justify-center"
            >
              <div
                class="w-full rounded-base border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden transition-[max-width] duration-200"
                style={{
                  'max-width': viewport() === 'mobile' ? '375px' : '600px',
                }}
              >
                <iframe
                  ref={(element) => {
                    frame = element;
                  }}
                  title={`${active().title} rendered email preview`}
                  srcdoc={active().html}
                  onLoad={observeFrame}
                  sandbox="allow-same-origin"
                  class="block w-full border-0 bg-white"
                  style={{ height: `${frameHeight()}px` }}
                />
              </div>
            </Tabs.Content>

            <Tabs.Content
              value="jsx"
              class="p-gutter-lg bg-code-surface text-on-code-surface overflow-auto max-h-[680px]"
            >
              <pre class="font-code text-code-md leading-relaxed whitespace-pre-wrap break-words">
                <code>{active().jsx}</code>
              </pre>
            </Tabs.Content>

            <Tabs.Content
              value="html"
              class="p-gutter-lg bg-code-surface text-on-code-surface overflow-auto max-h-[680px]"
            >
              <pre class="font-code text-code-md leading-relaxed whitespace-pre-wrap break-all">
                <code>{active().html}</code>
              </pre>
            </Tabs.Content>
          </Tabs>
        </div>
      </div>
    </section>
  );
};
