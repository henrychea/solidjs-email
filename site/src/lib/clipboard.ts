import { createSignal } from 'solid-js';

export function createClipboard() {
  const [copiedKey, setCopiedKey] = createSignal<string | null>(null);
  let timer: number | undefined;

  async function copy(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }

    setCopiedKey(key);
    window.clearTimeout(timer);
    timer = window.setTimeout(() => setCopiedKey(null), 1400);
  }

  return { copy, copiedKey };
}
