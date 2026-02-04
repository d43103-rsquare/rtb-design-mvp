import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Foundation/Typography',
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const FontSizes: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>Font Sizes</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {[
          { name: 'text-xs', size: '12px', lineHeight: '16px' },
          { name: 'text-sm', size: '14px', lineHeight: '20px' },
          { name: 'text-base', size: '16px', lineHeight: '24px' },
          { name: 'text-lg', size: '18px', lineHeight: '28px' },
          { name: 'text-xl', size: '20px', lineHeight: '28px' },
          { name: 'text-2xl', size: '24px', lineHeight: '32px' },
          { name: 'text-3xl', size: '30px', lineHeight: '36px' },
          { name: 'text-4xl', size: '36px', lineHeight: '40px' },
        ].map(({ name, size, lineHeight }) => (
          <div key={name} style={{ display: 'flex', alignItems: 'baseline', gap: '24px' }}>
            <code style={{ width: '100px', fontSize: '12px', color: '#666' }}>{name}</code>
            <span style={{ fontSize: size, lineHeight }}>{size} / {lineHeight}</span>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const FontWeights: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>Font Weights</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {[
          { name: 'Regular', weight: 400 },
          { name: 'Medium', weight: 500 },
          { name: 'Semibold', weight: 600 },
          { name: 'Bold', weight: 700 },
        ].map(({ name, weight }) => (
          <div key={name} style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <code style={{ width: '100px', fontSize: '12px', color: '#666' }}>font-{weight}</code>
            <span style={{ fontSize: '18px', fontWeight: weight }}>{name} ({weight})</span>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const FontFamily: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>Font Family</h2>
      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Pretendard (Primary)</h3>
        <p style={{ fontFamily: 'Pretendard, sans-serif', fontSize: '16px' }}>
          가나다라마바사 ABCDEFG abcdefg 1234567890
        </p>
        <code style={{ fontSize: '12px', color: '#666', display: 'block', marginTop: '8px' }}>
          font-family: Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif
        </code>
      </div>
    </div>
  ),
};

export const Headings: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>Headings</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div>
          <code style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>H1 - 36px / Bold</code>
          <h1 style={{ fontSize: '36px', fontWeight: 700 }}>Heading 1</h1>
        </div>
        <div>
          <code style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>H2 - 30px / Bold</code>
          <h2 style={{ fontSize: '30px', fontWeight: 700 }}>Heading 2</h2>
        </div>
        <div>
          <code style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>H3 - 24px / Semibold</code>
          <h3 style={{ fontSize: '24px', fontWeight: 600 }}>Heading 3</h3>
        </div>
        <div>
          <code style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>H4 - 20px / Semibold</code>
          <h4 style={{ fontSize: '20px', fontWeight: 600 }}>Heading 4</h4>
        </div>
        <div>
          <code style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>H5 - 18px / Medium</code>
          <h5 style={{ fontSize: '18px', fontWeight: 500 }}>Heading 5</h5>
        </div>
        <div>
          <code style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>H6 - 16px / Medium</code>
          <h6 style={{ fontSize: '16px', fontWeight: 500 }}>Heading 6</h6>
        </div>
      </div>
    </div>
  ),
};
