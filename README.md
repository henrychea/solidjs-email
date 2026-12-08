<div align="center">
  <h1>solidjs-email</h1>
  <p>Build and preview transactional emails with SolidJS components.</p>
  <p>
    <a href="https://www.npmjs.com/package/@solidjs-email/main"><img src="https://img.shields.io/npm/v/@solidjs-email/main.svg" alt="npm version" /></a>
    <a href="https://github.com/henrychea/solidjs-email/blob/main/LICENSE"><img src="https://img.shields.io/github/license/henrychea/solidjs-email.svg" alt="MIT license" /></a>
    <a href="https://github.com/henrychea/solidjs-email/actions/workflows/ci.yml"><img src="https://github.com/henrychea/solidjs-email/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
    <a href="https://www.solidjs.com/"><img src="https://img.shields.io/badge/SolidJS-2.x-2C4F7C" alt="SolidJS v2" /></a>
    <a href="https://henrychea.github.io/solidjs-email/"><img src="https://img.shields.io/badge/live%20site-previewer-D95D39" alt="Live site" /></a>
  </p>
</div>

## Why solidjs-email

`solidjs-email` is a collection of unstyled, table-safe email primitives for
SolidJS. It brings the ergonomics of [react.email](https://react.email) to the
SolidJS ecosystem: write JSX components, render deterministic HTML, and send
through any provider.

Every component compiles to markup that survives Gmail, Apple Mail, and
Outlook, including VML button fallbacks and inline styles. The renderer runs on
the server, in a build script, or in a Vite plugin.

Try the interactive previewer: https://henrychea.github.io/solidjs-email/

## Key features

- **SolidJS v2 primitives** with fine-grained props and TypeScript types.
- **Table-safe HTML output** with Outlook VML fallbacks and inline styles.
- **Tailwind CSS v4 support** through the `Tailwind` wrapper and style inliner.
- **Kobalte v2 dev server** for browsing templates with accessible tabs and
  viewport toggles.
- **One render function** for HTML, pretty HTML, or plain text.
- **Works with Resend, Nodemailer, and any transport** that accepts HTML.

## Installation

```bash
npm install @solidjs-email/main solid-js
pnpm add @solidjs-email/main solid-js
bun add @solidjs-email/main solid-js
yarn add @solidjs-email/main solid-js
```

Install individual packages when you only need a subset:

```bash
pnpm add @solidjs-email/render @solidjs-email/button @solidjs-email/container solid-js
```

## Quick start

```tsx
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  render,
  Section,
  Tailwind,
  Text,
} from '@solidjs-email/main';

type WelcomeEmailProps = {
  name: string;
};

function WelcomeEmail(props: WelcomeEmailProps) {
  return (
    <Html lang="en">
      <Head />
      <Tailwind>
        <Body class="bg-white font-sans">
          <Preview>Welcome to our platform!</Preview>
          <Container class="mx-auto max-w-[560px] px-4 py-8">
            <Heading class="text-2xl font-bold text-gray-900">
              Hello, {props.name}!
            </Heading>
            <Text class="text-gray-600">
              Welcome to our platform. We are excited to have you!
            </Text>
            <Section class="my-8 text-center">
              <Button
                class="rounded-md bg-blue-600 px-6 py-3 text-white"
                href="https://example.com/get-started"
              >
                Get Started
              </Button>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

const html = await render(() => <WelcomeEmail name="John" />);
```

## Dev server CLI

Preview every template in your emails directory with automatic reload:

```bash
pnpm add -D @solidjs-email/dev-server
pnpm exec solidjs-email dev --dir ./emails --port 6008
```

The dev server lists templates in a sidebar, renders them in an iframe, and
switches between Preview and HTML with Kobalte tabs.

Inside this monorepo:

```bash
pnpm dev
```

## Rendering options

```tsx
import { render } from '@solidjs-email/main';

const html = await render(() => <MyEmail />);
const prettyHtml = await render(() => <MyEmail />, { pretty: true });
const plainText = await render(() => <MyEmail />, { plainText: true });

const withTailwind = await render(() => <MyEmail />, {
  tailwind: {
    config: { theme: { extend: {} } },
  },
});
```

## Sending emails

### Resend

```tsx
import { Resend } from 'resend';
import { render } from '@solidjs-email/main';
import { WelcomeEmail } from './emails/welcome';

const resend = new Resend('re_123456789');
const html = await render(() => <WelcomeEmail name="John" />);

await resend.emails.send({
  from: 'hello@example.com',
  to: 'john@example.com',
  subject: 'Welcome!',
  html,
});
```

### Nodemailer

```tsx
import nodemailer from 'nodemailer';
import { render } from '@solidjs-email/main';
import { WelcomeEmail } from './emails/welcome';

const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
});

const html = await render(() => <WelcomeEmail name="John" />);

await transporter.sendMail({
  from: 'hello@example.com',
  to: 'john@example.com',
  subject: 'Welcome!',
  html,
});
```

## Components

| Component | Description | Package |
| --------- | ----------- | ------- |
| [`Html`](./packages/html) | Root HTML document wrapper | `@solidjs-email/html` |
| [`Head`](./packages/head) | Email head with meta tags | `@solidjs-email/head` |
| [`Body`](./packages/body) | Body with table layout | `@solidjs-email/body` |
| [`Container`](./packages/container) | Centered container | `@solidjs-email/container` |
| [`Section`](./packages/section) | Table section wrapper | `@solidjs-email/section` |
| [`Row`](./packages/row) | Table row | `@solidjs-email/row` |
| [`Column`](./packages/column) | Table column | `@solidjs-email/column` |
| [`Button`](./packages/button) | CTA button link | `@solidjs-email/button` |
| [`Text`](./packages/text) | Paragraph text | `@solidjs-email/text` |
| [`Heading`](./packages/heading) | h1-h6 headings | `@solidjs-email/heading` |
| [`Link`](./packages/link) | Anchor link | `@solidjs-email/link` |
| [`Img`](./packages/img) | Image | `@solidjs-email/img` |
| [`Hr`](./packages/hr) | Horizontal rule | `@solidjs-email/hr` |
| [`Preview`](./packages/preview) | Hidden preview text | `@solidjs-email/preview` |
| [`Font`](./packages/font) | Custom web fonts | `@solidjs-email/font` |
| [`Markdown`](./packages/markdown) | Markdown to HTML | `@solidjs-email/markdown` |
| [`CodeBlock`](./packages/code-block) | Syntax highlighted code | `@solidjs-email/code-block` |
| [`CodeInline`](./packages/code-inline) | Inline code snippet | `@solidjs-email/code-inline` |
| [`Tailwind`](./packages/tailwind) | Tailwind CSS support | `@solidjs-email/tailwind` |

## Packages

| Package | Description |
| ------- | ----------- |
| [`@solidjs-email/main`](./packages/solidjs-email) | Main entry: every component plus `render` |
| [`@solidjs-email/components`](./packages/components) | All components without the renderer |
| [`@solidjs-email/render`](./packages/render) | HTML, pretty HTML, and plain-text rendering |
| [`@solidjs-email/dev-server`](./packages/dev-server) | Template preview CLI with Kobalte UI |

## Tailwind CSS support

The `Tailwind` component converts utility classes into inline styles for email
client compatibility.

```tsx
import { Tailwind, Text } from '@solidjs-email/main';

<Tailwind>
  <Text class="text-lg font-bold text-blue-600">Styled with Tailwind!</Text>
</Tailwind>;
```

## Custom fonts

```tsx
import { Font, Head, Html } from '@solidjs-email/main';

<Html>
  <Head>
    <Font
      fontFamily="Roboto"
      fallbackFontFamily="Arial"
      webFont={{
        url: 'https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Me5Q.ttf',
        format: 'truetype',
      }}
    />
  </Head>
</Html>;
```

## Markdown and code

```tsx
import { CodeBlock, CodeInline, Markdown, Text } from '@solidjs-email/main';

<Markdown>
  # Hello World

  This is **bold** and this is *italic*.
</Markdown>;

<CodeBlock language="typescript" theme="dracula">
  {`const greeting = "Hello, World!";`}
</CodeBlock>;

<Text>
  Use <CodeInline>npm install @solidjs-email/main</CodeInline> to install.
</Text>;
```

## TypeScript

All packages ship TypeScript declarations.

```tsx
import type {
  ButtonProps,
  ContainerProps,
  TextProps,
} from '@solidjs-email/main';
```

## Static site

The GitHub Pages site lives in [`site/`](./site) and is built with SolidJS v2,
Kobalte v2, Tailwind CSS v4, and Vite. Email previews are rendered at build
time from the real components, so the site shows the same HTML your users
receive.

```bash
pnpm site:build
pnpm site:dev
```

## Security

Report vulnerabilities through the process in [`SECURITY.md`](./SECURITY.md).

## License

MIT © solidjs-email contributors
