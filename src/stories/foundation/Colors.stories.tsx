import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Foundation/Colors',
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const ColorSwatch = ({ name, token, value }: { name: string; token: string; value: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
    <div
      style={{
        width: '48px',
        height: '48px',
        backgroundColor: value,
        borderRadius: '8px',
        border: '1px solid rgba(0,0,0,0.1)',
      }}
    />
    <div>
      <div style={{ fontWeight: 500, fontSize: '14px' }}>{name}</div>
      <code style={{ fontSize: '12px', color: '#666' }}>{token}</code>
    </div>
  </div>
);

const ColorScale = ({ name, prefix, colors }: { name: string; prefix: string; colors: { step: string; value: string }[] }) => (
  <div style={{ marginBottom: '32px' }}>
    <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>{name}</h3>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '8px' }}>
      {colors.map(({ step, value }) => (
        <ColorSwatch key={step} name={step} token={`--color-${prefix}-${step}`} value={value} />
      ))}
    </div>
  </div>
);

export const Primary: Story = {
  name: 'Primary (Modulor Purple)',
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>Primary Colors</h2>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px' }}>
        Modulor Purple - Brand primary color
      </p>
      <ColorScale
        name="Primary"
        prefix="primary"
        colors={[
          { step: '0', value: '#F9F8FF' },
          { step: '50', value: '#F9F8FF' },
          { step: '100', value: '#F6F4FF' },
          { step: '200', value: '#F1EEFF' },
          { step: '300', value: '#E8E3FF' },
          { step: '400', value: '#D6CEFC' },
          { step: '500', value: '#B6A7F6' },
          { step: '600', value: '#8870ED' },
          { step: '700', value: '#5E44CB' },
          { step: '800', value: '#382194' },
          { step: '900', value: '#271767' },
        ]}
      />
    </div>
  ),
};

export const Secondary: Story = {
  name: 'Secondary (Modulor Blue)',
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>Secondary Colors</h2>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px' }}>
        Modulor Blue - Secondary brand color
      </p>
      <ColorScale
        name="Secondary"
        prefix="secondary"
        colors={[
          { step: '0', value: '#F3F6FF' },
          { step: '50', value: '#F3F6FF' },
          { step: '100', value: '#EBF0FE' },
          { step: '200', value: '#DAE4FF' },
          { step: '300', value: '#CEDBFF' },
          { step: '400', value: '#B0C6FF' },
          { step: '500', value: '#6B8FEF' },
          { step: '600', value: '#3C67D8' },
          { step: '700', value: '#23449A' },
          { step: '800', value: '#182F6B' },
          { step: '900', value: '#10204A' },
        ]}
      />
    </div>
  ),
};

export const Tertiary: Story = {
  name: 'Tertiary (Modulor Teal)',
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>Tertiary Colors</h2>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px' }}>
        Modulor Teal - Tertiary brand color
      </p>
      <ColorScale
        name="Tertiary"
        prefix="tertiary"
        colors={[
          { step: '0', value: '#F1FFFE' },
          { step: '50', value: '#F1FFFE' },
          { step: '100', value: '#E9FCFA' },
          { step: '200', value: '#D7F7F3' },
          { step: '300', value: '#BCEEE8' },
          { step: '400', value: '#8FE4D9' },
          { step: '500', value: '#31C4B2' },
          { step: '600', value: '#098D7D' },
          { step: '700', value: '#06625C' },
          { step: '800', value: '#044440' },
          { step: '900', value: '#022F2C' },
        ]}
      />
    </div>
  ),
};

export const Gray: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>Gray Colors</h2>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px' }}>
        Neutral gray scale for text, backgrounds, and borders
      </p>
      <ColorScale
        name="Gray"
        prefix="gray"
        colors={[
          { step: '0', value: '#FFFFFF' },
          { step: '50', value: '#FAFAFA' },
          { step: '100', value: '#F5F5F5' },
          { step: '200', value: '#EEEFF1' },
          { step: '300', value: '#E0E0E0' },
          { step: '400', value: '#BDBDBD' },
          { step: '500', value: '#9E9E9E' },
          { step: '600', value: '#757575' },
          { step: '700', value: '#616161' },
          { step: '800', value: '#424242' },
          { step: '900', value: '#212121' },
        ]}
      />
    </div>
  ),
};

export const Chromatic: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>Chromatic Colors</h2>

      <ColorScale
        name="Red"
        prefix="red"
        colors={[
          { step: '0', value: '#FFEAEC' },
          { step: '50', value: '#FFEAEC' },
          { step: '100', value: '#FFCACE' },
          { step: '200', value: '#F29492' },
          { step: '300', value: '#E86A68' },
          { step: '400', value: '#F14541' },
          { step: '500', value: '#F43022' },
          { step: '600', value: '#E62323' },
          { step: '700', value: '#D4141E' },
          { step: '800', value: '#C80516' },
          { step: '900', value: '#B90006' },
        ]}
      />

      <ColorScale
        name="Yellow"
        prefix="yellow"
        colors={[
          { step: '0', value: '#FFF9E1' },
          { step: '50', value: '#FFF9E1' },
          { step: '100', value: '#FFEEB2' },
          { step: '200', value: '#FFE381' },
          { step: '300', value: '#FFD94B' },
          { step: '400', value: '#FFCE1E' },
          { step: '500', value: '#FFC800' },
          { step: '600', value: '#FFB700' },
          { step: '700', value: '#FFA400' },
          { step: '800', value: '#FF9300' },
          { step: '900', value: '#FF7200' },
        ]}
      />

      <ColorScale
        name="Green"
        prefix="green"
        colors={[
          { step: '0', value: '#E5F6EC' },
          { step: '50', value: '#E5F6EC' },
          { step: '100', value: '#C1E7D1' },
          { step: '200', value: '#99D8B4' },
          { step: '300', value: '#6DC996' },
          { step: '400', value: '#49BE80' },
          { step: '500', value: '#17B26A' },
          { step: '600', value: '#0DA35F' },
          { step: '700', value: '#009153' },
          { step: '800', value: '#007F47' },
          { step: '900', value: '#006032' },
        ]}
      />

      <ColorScale
        name="Blue"
        prefix="blue"
        colors={[
          { step: '0', value: '#E2F3FF' },
          { step: '50', value: '#E2F3FF' },
          { step: '100', value: '#B9E1FF' },
          { step: '200', value: '#86CEFF' },
          { step: '300', value: '#41B8FF' },
          { step: '400', value: '#00AAFF' },
          { step: '500', value: '#0090FF' },
          { step: '600', value: '#008AFF' },
          { step: '700', value: '#0075FF' },
          { step: '800', value: '#0062FF' },
          { step: '900', value: '#2638E0' },
        ]}
      />
    </div>
  ),
};

export const Semantic: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>Semantic Colors</h2>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px' }}>
        Contextual colors for feedback and status
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '24px' }}>
        <div>
          <ColorSwatch name="Success" token="--color-success" value="#17B26A" />
          <ColorSwatch name="Success Light" token="--color-success-light" value="#C1E7D1" />
          <ColorSwatch name="Success Dark" token="--color-success-dark" value="#009153" />
        </div>
        <div>
          <ColorSwatch name="Error" token="--color-error" value="#E62323" />
          <ColorSwatch name="Error Light" token="--color-error-light" value="#FFCACE" />
          <ColorSwatch name="Error Dark" token="--color-error-dark" value="#C80516" />
        </div>
        <div>
          <ColorSwatch name="Warning" token="--color-warning" value="#FFB700" />
          <ColorSwatch name="Warning Light" token="--color-warning-light" value="#FFEEB2" />
          <ColorSwatch name="Warning Dark" token="--color-warning-dark" value="#FF9300" />
        </div>
        <div>
          <ColorSwatch name="Info" token="--color-info" value="#0090FF" />
          <ColorSwatch name="Info Light" token="--color-info-light" value="#B9E1FF" />
          <ColorSwatch name="Info Dark" token="--color-info-dark" value="#0075FF" />
        </div>
      </div>
    </div>
  ),
};

export const ServiceIcons: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>Service Icon Colors</h2>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px' }}>
        Colors used for service icons
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
        <ColorSwatch name="Primary" token="--color-icon-primary" value="#5534e1" />
        <ColorSwatch name="Primary Light" token="--color-icon-primary-light" value="#785fe7" />
        <ColorSwatch name="Secondary" token="--color-icon-secondary" value="#23d35e" />
        <ColorSwatch name="Secondary Light" token="--color-icon-secondary-light" value="#6de696" />
        <ColorSwatch name="White" token="--color-icon-white" value="#ffffff" />
        <ColorSwatch name="Disabled" token="--color-icon-disabled" value="#9E9E9E" />
      </div>
    </div>
  ),
};
