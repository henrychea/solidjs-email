import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import solid from '@solidjs/vite-plugin';
import { createServer, type Plugin } from 'vite';
import type { EmailPreview } from '../src/types';

const VIRTUAL_ID = 'virtual:email-previews';
const RESOLVED_ID = `\0${VIRTUAL_ID}`;

type RawPreview = Omit<EmailPreview, 'jsx'>;

export function emailPreviews(): Plugin {
  let root = process.cwd();
  let cache: Promise<EmailPreview[]> | undefined;

  async function build(): Promise<EmailPreview[]> {
    const server = await createServer({
      root,
      configFile: false,
      logLevel: 'error',
      appType: 'custom',
      plugins: [solid({ ssr: true })],
      server: { middlewareMode: true, hmr: false },
    });

    try {
      const module = await server.ssrLoadModule('/src/emails/prerender.ts');
      const rendered = (await module.prerenderEmails()) as RawPreview[];

      return Promise.all(
        rendered.map(async (preview) => ({
          ...preview,
          jsx: await readFile(join(root, 'src/emails', preview.file), 'utf8'),
        })),
      );
    } finally {
      await server.close();
    }
  }

  function previews(): Promise<EmailPreview[]> {
    cache ??= build();
    return cache;
  }

  return {
    name: 'solidjs-email-previews',

    configResolved(config) {
      root = config.root;
    },

    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
    },

    async load(id) {
      if (id !== RESOLVED_ID) return;
      return `export default ${JSON.stringify(await previews())};`;
    },

    async transformIndexHtml() {
      const json = JSON.stringify(await previews()).replace(/</g, '\\u003c');

      return [
        {
          tag: 'script',
          attrs: { type: 'application/json', id: 'email-previews' },
          children: json,
          injectTo: 'body',
        },
      ];
    },
  };
}
