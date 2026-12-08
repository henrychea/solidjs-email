import { resolve } from 'node:path';
import solid from '@solidjs/vite-plugin';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [
    solid({
      ssr: true,
    }),
  ],
  test: {
    environment: 'node',
    globals: true,
  },
  resolve: {
    conditions: ['node', 'solid'],
    alias: {
      '@solidjs-email/render': resolve(
        import.meta.dirname,
        'packages/render/src/index.ts',
      ),
      '@solidjs-email/html': resolve(import.meta.dirname, 'packages/html/src/index.ts'),
      '@solidjs-email/head': resolve(import.meta.dirname, 'packages/head/src/index.ts'),
      '@solidjs-email/body': resolve(import.meta.dirname, 'packages/body/src/index.ts'),
      '@solidjs-email/tailwind': resolve(
        import.meta.dirname,
        'packages/tailwind/src/index.ts',
      ),
      '@solidjs-email/components': resolve(
        import.meta.dirname,
        'packages/components/src/index.ts',
      ),
      '@solidjs-email/button': resolve(
        import.meta.dirname,
        'packages/button/src/index.ts',
      ),
      '@solidjs-email/code-inline': resolve(
        import.meta.dirname,
        'packages/code-inline/src/index.ts',
      ),
      '@solidjs-email/code-block': resolve(
        import.meta.dirname,
        'packages/code-block/src/index.ts',
      ),
      '@solidjs-email/container': resolve(
        import.meta.dirname,
        'packages/container/src/index.ts',
      ),
      '@solidjs-email/section': resolve(
        import.meta.dirname,
        'packages/section/src/index.ts',
      ),
      '@solidjs-email/row': resolve(import.meta.dirname, 'packages/row/src/index.ts'),
      '@solidjs-email/column': resolve(
        import.meta.dirname,
        'packages/column/src/index.ts',
      ),
      '@solidjs-email/text': resolve(import.meta.dirname, 'packages/text/src/index.ts'),
      '@solidjs-email/link': resolve(import.meta.dirname, 'packages/link/src/index.ts'),
      '@solidjs-email/heading': resolve(
        import.meta.dirname,
        'packages/heading/src/index.ts',
      ),
      '@solidjs-email/img': resolve(import.meta.dirname, 'packages/img/src/index.ts'),
      '@solidjs-email/hr': resolve(import.meta.dirname, 'packages/hr/src/index.ts'),
      '@solidjs-email/preview': resolve(
        import.meta.dirname,
        'packages/preview/src/index.ts',
      ),
      '@solidjs-email/dev-server': resolve(
        import.meta.dirname,
        'packages/dev-server/src/index.ts',
      ),
      '@solidjs-email/font': resolve(import.meta.dirname, 'packages/font/src/index.ts'),
      '@solidjs-email/markdown': resolve(
        import.meta.dirname,
        'packages/markdown/src/index.ts',
      ),
      '@solidjs-email/main': resolve(
        import.meta.dirname,
        'packages/solidjs-email/src/index.ts',
      ),
    },
  },
});
