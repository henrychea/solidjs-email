import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Row,
  Section,
  Text,
} from '@solidjs-email/main';

export type UsageAlertEmailProps = {
  used?: string;
  total?: string;
  percent?: number;
  billingUrl?: string;
};

const font = '"Helvetica Neue", Helvetica, Arial, sans-serif';

export function UsageAlertEmail(props: UsageAlertEmailProps) {
  const used = props.used ?? '85,420';
  const total = props.total ?? '100,000';
  const percent = props.percent ?? 85.4;
  const billingUrl = props.billingUrl ?? 'https://acme.dev/billing';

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
        <Preview>Monthly email quota reached {percent}%</Preview>
        <Container
          style={{
            'max-width': '600px',
            'background-color': '#FFFFFF',
            border: '1px solid #C3C6D0',
            'border-radius': '6px',
            padding: '32px',
          }}
        >
          <Row>
            <Column style={{ 'vertical-align': 'middle' }}>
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
                ACME METRICS
              </Text>
            </Column>
            <Column
              style={{
                'vertical-align': 'top',
                'text-align': 'right',
                width: '1%',
              }}
            >
              <Text
                style={{
                  display: 'inline-block',
                  margin: '0',
                  'font-family': font,
                  'font-size': '11px',
                  'white-space': 'nowrap',
                  'font-weight': '700',
                  'letter-spacing': '0.4px',
                  color: '#601500',
                  'background-color': '#FFDBD1',
                  padding: '4px 8px',
                  'border-radius': '2px',
                }}
              >
                85% QUOTA
              </Text>
            </Column>
          </Row>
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
            Monthly send volume at {used} / {total}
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
            Your production project has used {percent}% of its monthly
            transactional email allowance. Upgrade or adjust rate limits to
            prevent delivery pauses.
          </Text>
          <Button
            href={billingUrl}
            style={{
              'background-color': '#A73918',
              color: '#FFFFFF',
              'border-radius': '4px',
              'font-family': font,
              'font-size': '14px',
              'font-weight': '600',
              padding: '12px 24px',
              margin: '8px 0 0',
            }}
          >
            Review Usage &amp; Quotas
          </Button>
          <Section
            style={{
              'background-color': '#EFF4FF',
              padding: '16px',
              margin: '24px 0 0',
            }}
          >
            <Text
              style={{
                margin: '0',
                'font-family': font,
                'font-size': '13px',
                'line-height': '19px',
                color: '#43474F',
              }}
            >
              Delivery continues until the quota is exhausted. Add a payment
              method to keep sending without interruption.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
