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

export type ChangelogEmailProps = {
  releaseUrl?: string;
};

const font = '"Helvetica Neue", Helvetica, Arial, sans-serif';

const changes = [
  'Added automatic VML button fallback for Outlook 2019+',
  'Reduced rendered HTML bundle size by 18%',
  'Published static SEO and GitHub Pages previewer support',
];

export function ChangelogEmail(props: ChangelogEmailProps) {
  const releaseUrl =
    props.releaseUrl ?? 'https://henrychea.github.io/solidjs-email/';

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
        <Preview>What's new in solidjs-email v2.0.0</Preview>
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
            SOLIDJS-EMAIL CHANGELOG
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
            What's new in v2.0.0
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
            Zero-config static CSS inlining for Gmail compatibility and faster
            SSR rendering in SolidStart.
          </Text>
          {changes.map((change) => (
            <Text
              style={{
                margin: '0 0 8px',
                'padding-left': '16px',
                'font-family': font,
                'font-size': '14px',
                'line-height': '22px',
                color: '#43474F',
                'border-left': '2px solid #D95D39',
              }}
            >
              {change}
            </Text>
          ))}
          <Hr
            style={{
              'border-top': '1px solid #C3C6D0',
              margin: '24px 0 16px',
            }}
          />
          <Button
            href={releaseUrl}
            style={{
              'background-color': '#103864',
              color: '#FFFFFF',
              'border-radius': '4px',
              'font-family': font,
              'font-size': '14px',
              'font-weight': '600',
              padding: '12px 24px',
            }}
          >
            Read Release Notes
          </Button>
        </Container>
      </Body>
    </Html>
  );
}
