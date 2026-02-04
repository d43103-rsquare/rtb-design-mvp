import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Foundation/Spacing',
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const SpacingItem = ({ name, token, value, pixels }: { name: string; token: string; value: string; pixels: number }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '8px' }}>
    <code style={{ width: '100px', fontSize: '12px', color: '#666' }}>{token}</code>
    <div
      style={{
        width: `${pixels}px`,
        height: '24px',
        backgroundColor: 'var(--color-primary-500)',
        borderRadius: '4px',
        minWidth: pixels > 0 ? '2px' : '0px',
      }}
    />
    <span style={{ fontSize: '14px', color: '#666', minWidth: '60px' }}>{value}</span>
    <span style={{ fontSize: '12px', color: '#9E9E9E' }}>{name}</span>
  </div>
);

export const SpaceTokens: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>Space Tokens</h2>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px' }}>
        Modulor Design System spacing scale based on 4px unit (0.25rem)
      </p>
      <div>
        {[
          { name: 'None', token: '--space-0', value: '0px', pixels: 0 },
          { name: 'Half', token: '--space-050', value: '2px', pixels: 2 },
          { name: '1x', token: '--space-100', value: '4px', pixels: 4 },
          { name: '1.5x', token: '--space-125', value: '6px', pixels: 6 },
          { name: '2x', token: '--space-150', value: '8px', pixels: 8 },
          { name: '3x', token: '--space-200', value: '12px', pixels: 12 },
          { name: '4x', token: '--space-250', value: '16px', pixels: 16 },
          { name: '5x', token: '--space-300', value: '20px', pixels: 20 },
          { name: '6x', token: '--space-350', value: '24px', pixels: 24 },
          { name: '7x', token: '--space-400', value: '28px', pixels: 28 },
          { name: '8x', token: '--space-450', value: '32px', pixels: 32 },
          { name: '9x', token: '--space-500', value: '36px', pixels: 36 },
          { name: '10x', token: '--space-550', value: '40px', pixels: 40 },
          { name: '11x', token: '--space-600', value: '44px', pixels: 44 },
          { name: '12x', token: '--space-650', value: '48px', pixels: 48 },
          { name: '14x', token: '--space-700', value: '56px', pixels: 56 },
          { name: '16x', token: '--space-750', value: '64px', pixels: 64 },
          { name: '20x', token: '--space-800', value: '80px', pixels: 80 },
        ].map(({ name, token, value, pixels }) => (
          <SpacingItem key={token} name={name} token={token} value={value} pixels={pixels} />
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
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Padding</h3>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {[
            { token: '--space-100', size: 4 },
            { token: '--space-150', size: 8 },
            { token: '--space-200', size: 12 },
            { token: '--space-250', size: 16 },
            { token: '--space-350', size: 24 },
          ].map(({ token, size }) => (
            <div key={token} style={{ textAlign: 'center' }}>
              <div
                style={{
                  padding: `${size}px`,
                  backgroundColor: 'var(--color-primary-100)',
                  border: '2px solid var(--color-primary-500)',
                  borderRadius: '4px',
                }}
              >
                <div style={{ backgroundColor: '#FFF', padding: '8px', fontSize: '12px' }}>
                  Content
                </div>
              </div>
              <code style={{ fontSize: '11px', color: '#666' }}>{token}</code>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Gap</h3>
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          {[
            { token: '--space-100', size: 4 },
            { token: '--space-150', size: 8 },
            { token: '--space-250', size: 16 },
            { token: '--space-350', size: 24 },
          ].map(({ token, size }) => (
            <div key={token} style={{ textAlign: 'center' }}>
              <div
                style={{
                  display: 'flex',
                  gap: `${size}px`,
                  padding: '8px',
                  backgroundColor: 'var(--color-gray-100)',
                  borderRadius: '4px',
                }}
              >
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    style={{
                      width: '24px',
                      height: '24px',
                      backgroundColor: 'var(--color-primary-500)',
                      borderRadius: '4px',
                    }}
                  />
                ))}
              </div>
              <code style={{ fontSize: '11px', color: '#666' }}>{token}</code>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Margin</h3>
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          {[
            { token: '--space-150', size: 8 },
            { token: '--space-250', size: 16 },
            { token: '--space-350', size: 24 },
            { token: '--space-450', size: 32 },
          ].map(({ token, size }) => (
            <div key={token} style={{ textAlign: 'center' }}>
              <div
                style={{
                  padding: '8px',
                  backgroundColor: 'var(--color-gray-100)',
                  borderRadius: '4px',
                }}
              >
                <div
                  style={{
                    marginBottom: `${size}px`,
                    padding: '8px 16px',
                    backgroundColor: 'var(--color-primary-500)',
                    color: '#FFF',
                    borderRadius: '4px',
                    fontSize: '12px',
                  }}
                >
                  Item 1
                </div>
                <div
                  style={{
                    padding: '8px 16px',
                    backgroundColor: 'var(--color-primary-500)',
                    color: '#FFF',
                    borderRadius: '4px',
                    fontSize: '12px',
                  }}
                >
                  Item 2
                </div>
              </div>
              <code style={{ fontSize: '11px', color: '#666' }}>{token}</code>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};
