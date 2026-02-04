import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Foundation/Elevation',
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const ShadowItem = ({ name, token, value, usage }: { name: string; token: string; value: string; usage: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '24px' }}>
    <div
      style={{
        width: '120px',
        height: '80px',
        backgroundColor: '#FFFFFF',
        borderRadius: '8px',
        boxShadow: value,
      }}
    />
    <div style={{ flex: 1 }}>
      <div style={{ fontWeight: 600, marginBottom: '4px' }}>{name}</div>
      <code style={{ fontSize: '11px', display: 'block', marginBottom: '4px', color: '#666' }}>{token}</code>
      <span style={{ fontSize: '12px', color: '#757575' }}>{usage}</span>
    </div>
  </div>
);

export const ShadowScale: Story = {
  render: () => (
    <div style={{ padding: '24px', backgroundColor: '#F5F5F5', minHeight: '100vh' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>Elevation (Shadow) Scale</h2>
      <div>
        {[
          { name: 'Small', token: '--shadow-sm', value: '0 1px 8px 0 rgba(42, 48, 58, 0.10)', usage: 'Cards, Subtle elements' },
          { name: 'Medium', token: '--shadow-md', value: '0 1px 10px 0 rgba(42, 48, 55, 0.20)', usage: 'Dropdown, Hover states' },
          { name: 'Large', token: '--shadow-lg', value: '0 8px 25px 0 rgba(42, 48, 58, 0.25)', usage: 'Popover, Tooltip' },
          { name: 'X-Large', token: '--shadow-xl', value: '0 8px 30px 0 rgba(42, 48, 58, 0.30)', usage: 'Dialog, Modal' },
        ].map(({ name, token, value, usage }) => (
          <ShadowItem key={token} name={name} token={token} value={value} usage={usage} />
        ))}
      </div>
    </div>
  ),
};

export const Usage: Story = {
  render: () => (
    <div style={{ padding: '24px', backgroundColor: '#F5F5F5', minHeight: '100vh' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>Usage Examples</h2>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Card</h3>
        <div
          style={{
            width: '280px',
            padding: '20px',
            backgroundColor: '#FFF',
            borderRadius: '12px',
            boxShadow: '0 1px 8px 0 rgba(42, 48, 58, 0.10)',
          }}
        >
          <div style={{ fontWeight: 600, marginBottom: '8px' }}>Card Title</div>
          <div style={{ fontSize: '14px', color: '#666' }}>
            This card uses shadow-sm for a subtle elevation effect.
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Dropdown</h3>
        <div
          style={{
            width: '200px',
            padding: '8px',
            backgroundColor: '#FFF',
            borderRadius: '8px',
            boxShadow: '0 1px 10px 0 rgba(42, 48, 55, 0.20)',
          }}
        >
          {['Option 1', 'Option 2', 'Option 3'].map((option) => (
            <div
              key={option}
              style={{
                padding: '8px 12px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              {option}
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Modal</h3>
        <div
          style={{
            width: '320px',
            padding: '24px',
            backgroundColor: '#FFF',
            borderRadius: '12px',
            boxShadow: '0 8px 30px 0 rgba(42, 48, 58, 0.30)',
          }}
        >
          <div style={{ fontWeight: 600, fontSize: '18px', marginBottom: '12px' }}>Modal Title</div>
          <div style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>
            This modal uses shadow-xl for maximum elevation.
          </div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
            <button
              style={{
                padding: '8px 16px',
                backgroundColor: '#F5F5F5',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
            <button
              style={{
                padding: '8px 16px',
                backgroundColor: '#3296FF',
                color: '#FFF',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  ),
};
