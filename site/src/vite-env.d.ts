/// <reference types="vite/client" />

import type { EmailPreview } from './types';

declare module 'virtual:email-previews' {
  const previews: EmailPreview[];
  export default previews;
}
