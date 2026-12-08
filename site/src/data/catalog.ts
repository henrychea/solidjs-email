export type CatalogCategory = 'Layout' | 'Typography' | 'Actions' | 'Utilities';

export interface CatalogItem {
  name: string;
  category: CatalogCategory;
  description: string;
  signature: string;
  snippet: string;
}

export const catalog: CatalogItem[] = [
  {
    name: 'Html',
    category: 'Layout',
    description:
      'Root HTML document wrapper with an XHTML doctype for consistent email client rendering.',
    signature: 'lang?: string; dir?: "ltr" | "rtl"',
    snippet: '<Html lang="en">{children}</Html>',
  },
  {
    name: 'Head',
    category: 'Layout',
    description:
      'Injects UTF-8 meta, viewport rules, and client-safe style tags.',
    signature: 'children?: JSX.Element',
    snippet: '<Head><title>Welcome</title></Head>',
  },
  {
    name: 'Body',
    category: 'Layout',
    description:
      'Normalizes the outer background color and resets default client margins.',
    signature: 'style?: JSX.CSSProperties',
    snippet: "<Body style={{ background: '#F8F9FF' }}>{children}</Body>",
  },
  {
    name: 'Container',
    category: 'Layout',
    description:
      'Centers email content inside a 600px table-backed layout wrapper.',
    signature: 'maxWidth?: string; align?: "center"',
    snippet: '<Container maxWidth="600px">{children}</Container>',
  },
  {
    name: 'Section',
    category: 'Layout',
    description:
      'Full-width table row block for grouping headings, copy, and CTAs.',
    signature: 'style?: JSX.CSSProperties',
    snippet: "<Section style={{ padding: '24px 0' }}>{children}</Section>",
  },
  {
    name: 'Heading',
    category: 'Typography',
    description:
      'Semantic heading with reset margins and crisp line-height across clients.',
    signature: 'as?: "h1" | "h2" | "h3" | "h4"',
    snippet: '<Heading as="h2">Reset your password</Heading>',
  },
  {
    name: 'Text',
    category: 'Typography',
    description:
      'Paragraph primitive with 15px/22px defaults and safe vertical rhythm.',
    signature: 'style?: JSX.CSSProperties',
    snippet: '<Text>Confirm your email address below.</Text>',
  },
  {
    name: 'Button',
    category: 'Actions',
    description:
      'Bulletproof anchor CTA with padding and an Outlook VML fallback.',
    signature: 'href: string; pX?: number; pY?: number',
    snippet: '<Button href="https://acme.dev">Verify Email</Button>',
  },
  {
    name: 'Hr',
    category: 'Utilities',
    description: '1px horizontal divider rendered safely in Gmail and Apple Mail.',
    signature: 'style?: JSX.CSSProperties',
    snippet: "<Hr style={{ borderColor: '#C3C6D0' }} />",
  },
  {
    name: 'Preview',
    category: 'Utilities',
    description:
      'Hidden inbox preheader text displayed next to the subject line.',
    signature: 'children: string',
    snippet: '<Preview>Your verification code is inside</Preview>',
  },
];

export const categories = [
  'All',
  'Layout',
  'Typography',
  'Actions',
  'Utilities',
] as const;

export type CategoryFilter = (typeof categories)[number];
