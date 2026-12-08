import type { JSX } from '@solidjs/web';
import type { Component } from 'solid-js';
import { omit } from 'solid-js';

export type PreviewProps = Readonly<
  Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children'> & {
    children: JSX.Element;
  }
>;

const PREVIEW_MAX_LENGTH = 150;
const whiteSpaceCodes = '\xa0\u200C\u200B\u200D\u200E\u200F\uFEFF';

function toText(child: unknown): string {
  if (child === null || child === undefined || typeof child === 'boolean') {
    return '';
  }
  if (typeof child === 'function') {
    return toText((child as () => unknown)());
  }
  if (Array.isArray(child)) {
    return child.map(toText).join('');
  }
  return String(child);
}

export const Preview: Component<PreviewProps> = (props) => {
  const others = omit(props, 'children');

  const text = () => {
    return toText(props.children).substring(0, PREVIEW_MAX_LENGTH);
  };

  const whitespace = () => {
    const t = text();
    if (t.length >= PREVIEW_MAX_LENGTH) {
      return null;
    }
    return whiteSpaceCodes.repeat(PREVIEW_MAX_LENGTH - t.length);
  };

  return (
    <div
      style={{
        display: 'none',
        overflow: 'hidden',
        'line-height': '1px',
        opacity: 0,
        'max-height': 0,
        'max-width': 0,
      }}
      data-skip-in-text={true}
      {...others}
    >
      {text()}
      {whitespace() && <div>{whitespace()}</div>}
    </div>
  );
};
