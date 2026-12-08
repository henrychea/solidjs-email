import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from '@solidjs-email/main';

export type TeamInviteEmailProps = {
  inviter?: string;
  inviterEmail?: string;
  team?: string;
  role?: string;
  inviteUrl?: string;
};

const font = '"Helvetica Neue", Helvetica, Arial, sans-serif';

export function TeamInviteEmail(props: TeamInviteEmailProps) {
  const inviter = props.inviter ?? 'Maya Lin';
  const inviterEmail = props.inviterEmail ?? 'maya@company.com';
  const team = props.team ?? 'Platform Core';
  const role = props.role ?? 'Engineer';
  const inviteUrl = props.inviteUrl ?? 'https://acme.dev/invite';

  return (
    <Html lang="en">
      <Head />
      <Body
        style={{
          'background-color': '#F8F9FF',
          margin: '0',
          padding: '32px 16px',
          'font-family': font,
        }}
      >
        <Preview>{inviter} invited you to join {team} on Acme</Preview>
        <Container
          style={{
            'max-width': '600px',
            'background-color': '#FFFFFF',
            border: '1px solid #C3C6D0',
            'border-radius': '6px',
            padding: '32px',
          }}
        >
          <Text
            style={{
              margin: '0 0 24px',
              'padding-bottom': '16px',
              'border-bottom': '1px solid #C3C6D0',
              'font-family': font,
              'font-size': '13px',
              'font-weight': '700',
              'letter-spacing': '1.2px',
              color: '#103864',
            }}
          >
            ACME WORKSPACE
          </Text>
          <Heading
            as="h1"
            style={{
              margin: '0 0 12px',
              'font-family': font,
              'font-size': '24px',
              'line-height': '30px',
              color: '#0B1C30',
            }}
          >
            Join {team}
          </Heading>
          <Text
            style={{
              margin: '0 0 16px',
              'font-family': font,
              'font-size': '15px',
              'line-height': '23px',
              color: '#43474F',
            }}
          >
            <strong style={{ color: '#0B1C30' }}>{inviter}</strong> (
            {inviterEmail}) invited you to collaborate in the{' '}
            <strong style={{ color: '#0B1C30' }}>{team}</strong> workspace as
            an <strong style={{ color: '#0B1C30' }}>{role}</strong>.
          </Text>
          <Button
            href={inviteUrl}
            style={{
              'background-color': '#103864',
              color: '#FFFFFF',
              'border-radius': '4px',
              'font-family': font,
              'font-size': '14px',
              'font-weight': '600',
              padding: '12px 24px',
              margin: '8px 0 24px',
            }}
          >
            Accept Invitation
          </Button>
          <Section style={{ 'background-color': '#EFF4FF', padding: '16px' }}>
            <Text
              style={{
                margin: '0',
                'font-family': font,
                'font-size': '13px',
                'line-height': '19px',
                color: '#43474F',
              }}
            >
              This invitation expires in 7 days. If you were not expecting it,
              you can ignore this email.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
