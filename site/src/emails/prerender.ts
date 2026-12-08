import { render } from '@solidjs-email/render';
import { createComponent } from 'solid-js';
import { emailTemplates } from './index';

export async function prerenderEmails() {
  const previews = [];

  for (const template of emailTemplates) {
    const html = await render(() =>
      createComponent(template.component, {}),
    );

    previews.push({
      id: template.id,
      title: template.title,
      subject: template.subject,
      from: template.from,
      to: template.to,
      file: template.file,
      html,
    });
  }

  return previews;
}
