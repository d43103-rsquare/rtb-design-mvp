import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Foundation/Radius',
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const RadiusItem = ({ name, token, value }: { name: string; token: string; value: string }) => (
  <div style={{ textAlign: 'center' }}>
    <div
      style={{
        width: '80px',
        height: '80px',
        backgroundColor: 'var(--color-primary-500)',
        borderRadius: value,
        marginBottom: '8px',
      }}
    />
    <div style={{ fontWeight: 500, fontSize: '14px' }}>{name}</div>
    <code style={{ fontSize: '11px', color: '#666' }}>{token}</code>
    <div style={{ fontSize: '12px', color: '#888', marginTop: '2px' }}>{value}</div>
  </div>
);

export const RadiusScale: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>Border Radius Scale</h2>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px' }}>
        Modulor Design System border radius tokens
      </p>
      <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
        {[
          { name: 'None', token: '--radius-none', value: '0px' },
          { name: 'XS', token: '--radius-xs', value: '4px' },
          { name: 'SM', token: '--radius-sm', value: '6px' },
          { name: 'MD', token: '--radius-md', value: '8px' },
          { name: 'LG', token: '--radius-lg', value: '16px' },
          { name: 'XL', token: '--radius-xl', value: '24px' },
          { name: 'Full', token: '--radius-full', value: '9999px' },
        ].map(({ name, token, value }) => (
          <RadiusItem key={token} name={name} token={token} value={value} />
        ))}
      </div>
    </div>
  ),
};

export const Usage: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>Usage Examples</h2>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Buttons</h3>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {[
            { name: 'xs', radius: '4px' },
            { name: 'sm', radius: '6px' },
            { name: 'md', radius: '8px' },
            { name: 'lg', radius: '16px' },
            { name: 'full', radius: '9999px' },
          ].map(({ name, radius }) => (
            <button
              key={name}
              style={{
                padding: '8px 16px',
                backgroundColor: 'var(--color-primary-500)',
                color: '#FFF',
                border: 'none',
                borderRadius: radius,
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              radius-{name}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Cards</h3>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {[
            { name: 'sm', radius: '6px' },
            { name: 'md', radius: '8px' },
            { name: 'lg', radius: '16px' },
            { name: 'xl', radius: '24px' },
          ].map(({ name, radius }) => (
            <div
              key={name}
              style={{
                width: '120px',
                padding: '16px',
                backgroundColor: '#FFF',
                border: '1px solid var(--color-gray-200)',
                borderRadius: radius,
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '12px', color: '#666' }}>radius-{name}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Avatars</h3>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          {[
            { name: 'md', radius: '8px' },
            { name: 'lg', radius: '16px' },
            { name: 'full', radius: '9999px' },
          ].map(({ name, radius }) => (
            <div key={name} style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  backgroundColor: 'var(--color-primary-500)',
                  borderRadius: radius,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFF',
                  fontWeight: 600,
                }}
              >
                JD
              </div>
              <code style={{ fontSize: '11px', color: '#666' }}>{name}</code>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Inputs</h3>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {[
            { name: 'xs', radius: '4px' },
            { name: 'sm', radius: '6px' },
            { name: 'md', radius: '8px' },
          ].map(({ name, radius }) => (
            <div key={name} style={{ textAlign: 'center' }}>
              <input
                type="text"
                placeholder={`radius-${name}`}
                style={{
                  padding: '8px 12px',
                  border: '1px solid var(--color-gray-300)',
                  borderRadius: radius,
                  fontSize: '14px',
                  outline: 'none',
                }}
              />
              <div style={{ marginTop: '4px' }}>
                <code style={{ fontSize: '11px', color: '#666' }}>{name}</code>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};
