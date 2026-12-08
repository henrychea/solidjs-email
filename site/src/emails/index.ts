import type { Component } from 'solid-js';
import { ChangelogEmail } from './changelog';
import { PasswordResetEmail } from './password-reset';
import { TeamInviteEmail } from './team-invite';
import { UsageAlertEmail } from './usage-alert';

export interface EmailTemplate {
  id: string;
  title: string;
  subject: string;
  from: string;
  to: string;
  file: string;
  component: Component;
}

export const emailTemplates: EmailTemplate[] = [
  {
    id: 'password-reset',
    title: 'Password Reset',
    subject: 'Reset your Acme Cloud password',
    from: 'security@acme.dev',
    to: 'alex@company.com',
    file: 'password-reset.tsx',
    component: PasswordResetEmail,
  },
  {
    id: 'team-invite',
    title: 'Team Invite',
    subject: 'Maya Lin invited you to join Platform Core on Acme',
    from: 'notifications@acme.dev',
    to: 'alex@company.com',
    file: 'team-invite.tsx',
    component: TeamInviteEmail,
  },
  {
    id: 'usage-alert',
    title: 'Usage Alert',
    subject: '[Alert] Monthly email quota reached 85%',
    from: 'metrics@acme.dev',
    to: 'alex@company.com',
    file: 'usage-alert.tsx',
    component: UsageAlertEmail,
  },
  {
    id: 'changelog',
    title: 'Changelog',
    subject: 'solidjs-email v2.0.0 — Static CSS inlining & Vite plugin',
    from: 'releases@solidjs.email',
    to: 'alex@company.com',
    file: 'changelog.tsx',
    component: ChangelogEmail,
  },
];
