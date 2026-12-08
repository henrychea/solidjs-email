export interface EmailPreview {
  id: string;
  title: string;
  subject: string;
  from: string;
  to: string;
  file: string;
  html: string;
  jsx: string;
}

export type PackageManager = 'npm' | 'pnpm' | 'bun' | 'yarn';

export type PreviewView = 'preview' | 'jsx' | 'html';

export type Viewport = 'desktop' | 'mobile';
