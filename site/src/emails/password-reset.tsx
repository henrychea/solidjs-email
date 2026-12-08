import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Text,
} from '@solidjs-email/main';

export type PasswordResetEmailProps = {
  resetUrl?: string;
  email?: string;
};

const font = '"Helvetica Neue", Helvetica, Arial, sans-serif';

export function PasswordResetEmail(props: PasswordResetEmailProps) {
  const resetUrl = props.resetUrl ?? 'https://acme.dev/reset';
  const email = props.email ?? 'alex@company.com';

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
        <Preview>Reset your Acme Cloud password within 30 minutes</Preview>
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
            ACME CLOUD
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
            Reset your password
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
            Someone requested a password reset for your Acme Cloud account (
            <strong style={{ color: '#0B1C30' }}>{email}</strong>). Use the
            button below to choose a new password within the next 30 minutes.
          </Text>
          <Button
            href={resetUrl}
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
            Reset Password
          </Button>
          <Hr
            style={{
              'border-top': '1px solid #C3C6D0',
              margin: '0 0 16px',
            }}
          />
          <Text
            style={{
              margin: '0',
              'font-family': font,
              'font-size': '13px',
              'line-height': '19px',
              color: '#43474F',
            }}
          >
            If you did not request this change, you can safely ignore this
            email. Your password will stay the same.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
