import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Foundation/Grid',
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const GridCell = ({ span = 1, label }: { span?: number; label: string }) => (
  <div
    style={{
      gridColumn: `span ${span}`,
      padding: '16px',
      backgroundColor: '#3296FF',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px',
      fontWeight: 500,
      textAlign: 'center',
    }}
  >
    {label}
  </div>
);

export const TwelveColumnGrid: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>12-Column Grid System</h2>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px' }}>
        The design system uses a 12-column grid layout for consistent spacing and alignment.
      </p>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Basic 12 Columns</h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '8px',
            padding: '16px',
            backgroundColor: '#F5F5F5',
            borderRadius: '8px',
          }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <GridCell key={i} label={`${i + 1}`} />
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Column Spans</h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '8px',
            padding: '16px',
            backgroundColor: '#F5F5F5',
            borderRadius: '8px',
          }}
        >
          <GridCell span={12} label="span 12" />
          <GridCell span={6} label="span 6" />
          <GridCell span={6} label="span 6" />
          <GridCell span={4} label="span 4" />
          <GridCell span={4} label="span 4" />
          <GridCell span={4} label="span 4" />
          <GridCell span={3} label="span 3" />
          <GridCell span={3} label="span 3" />
          <GridCell span={3} label="span 3" />
          <GridCell span={3} label="span 3" />
          <GridCell span={2} label="2" />
          <GridCell span={2} label="2" />
          <GridCell span={2} label="2" />
          <GridCell span={2} label="2" />
          <GridCell span={2} label="2" />
          <GridCell span={2} label="2" />
        </div>
      </div>
    </div>
  ),
};

export const CommonLayouts: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>Common Layouts</h2>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Sidebar + Content (3:9)</h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '16px',
            padding: '16px',
            backgroundColor: '#F5F5F5',
            borderRadius: '8px',
          }}
        >
          <div
            style={{
              gridColumn: 'span 3',
              padding: '48px 16px',
              backgroundColor: '#757575',
              color: 'white',
              borderRadius: '4px',
              textAlign: 'center',
            }}
          >
            Sidebar (3)
          </div>
          <div
            style={{
              gridColumn: 'span 9',
              padding: '48px 16px',
              backgroundColor: '#3296FF',
              color: 'white',
              borderRadius: '4px',
              textAlign: 'center',
            }}
          >
            Main Content (9)
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Two Columns (6:6)</h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '16px',
            padding: '16px',
            backgroundColor: '#F5F5F5',
            borderRadius: '8px',
          }}
        >
          <div
            style={{
              gridColumn: 'span 6',
              padding: '48px 16px',
              backgroundColor: '#3296FF',
              color: 'white',
              borderRadius: '4px',
              textAlign: 'center',
            }}
          >
            Left (6)
          </div>
          <div
            style={{
              gridColumn: 'span 6',
              padding: '48px 16px',
              backgroundColor: '#3296FF',
              color: 'white',
              borderRadius: '4px',
              textAlign: 'center',
            }}
          >
            Right (6)
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Three Columns (4:4:4)</h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '16px',
            padding: '16px',
            backgroundColor: '#F5F5F5',
            borderRadius: '8px',
          }}
        >
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              style={{
                gridColumn: 'span 4',
                padding: '48px 16px',
                backgroundColor: '#3296FF',
                color: 'white',
                borderRadius: '4px',
                textAlign: 'center',
              }}
            >
              Column {i} (4)
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>
          Content + Sidebar (8:4)
        </h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '16px',
            padding: '16px',
            backgroundColor: '#F5F5F5',
            borderRadius: '8px',
          }}
        >
          <div
            style={{
              gridColumn: 'span 8',
              padding: '48px 16px',
              backgroundColor: '#3296FF',
              color: 'white',
              borderRadius: '4px',
              textAlign: 'center',
            }}
          >
            Main Content (8)
          </div>
          <div
            style={{
              gridColumn: 'span 4',
              padding: '48px 16px',
              backgroundColor: '#757575',
              color: 'white',
              borderRadius: '4px',
              textAlign: 'center',
            }}
          >
            Sidebar (4)
          </div>
        </div>
      </div>
    </div>
  ),
};

export const GapSizes: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>Grid Gap Sizes</h2>

      {[
        { gap: 4, name: 'gap-1 (4px)' },
        { gap: 8, name: 'gap-2 (8px)' },
        { gap: 12, name: 'gap-3 (12px)' },
        { gap: 16, name: 'gap-4 (16px)' },
        { gap: 24, name: 'gap-6 (24px)' },
        { gap: 32, name: 'gap-8 (32px)' },
      ].map(({ gap, name }) => (
        <div key={gap} style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>{name}</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: `${gap}px`,
              padding: '16px',
              backgroundColor: '#F5F5F5',
              borderRadius: '8px',
            }}
          >
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                style={{
                  padding: '24px',
                  backgroundColor: '#3296FF',
                  color: 'white',
                  borderRadius: '4px',
                  textAlign: 'center',
                  fontSize: '12px',
                }}
              >
                Item {i}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
};

export const ResponsiveGrid: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>Responsive Grid</h2>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px' }}>
        Use Tailwind&apos;s responsive prefixes to adjust columns at different breakpoints.
      </p>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>
          Tailwind Classes Example
        </h3>
        <div
          style={{
            padding: '16px',
            backgroundColor: '#F5F5F5',
            borderRadius: '8px',
            marginBottom: '16px',
          }}
        >
          <code style={{ fontSize: '13px', fontFamily: 'monospace' }}>
            grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4
          </code>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ backgroundColor: '#F5F5F5' }}>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #E0E0E0' }}>
                Breakpoint
              </th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #E0E0E0' }}>
                Min Width
              </th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #E0E0E0' }}>
                Columns
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              { breakpoint: 'Default', width: '0px', cols: '1' },
              { breakpoint: 'sm', width: '640px', cols: '2' },
              { breakpoint: 'md', width: '768px', cols: '3' },
              { breakpoint: 'lg', width: '1024px', cols: '4' },
              { breakpoint: 'xl', width: '1280px', cols: '6' },
              { breakpoint: '2xl', width: '1536px', cols: '6+' },
            ].map(({ breakpoint, width, cols }) => (
              <tr key={breakpoint}>
                <td style={{ padding: '12px', borderBottom: '1px solid #E0E0E0' }}>
                  <code>{breakpoint}</code>
                </td>
                <td style={{ padding: '12px', borderBottom: '1px solid #E0E0E0' }}>{width}</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #E0E0E0' }}>{cols}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  ),
};

export const AutoFillGrid: Story = {
  render: () => (
    <div style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>Auto-Fill Grid</h2>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>
          Auto-fill with minmax()
        </h3>
        <p style={{ fontSize: '14px', color: '#666', marginBottom: '16px' }}>
          <code>grid-template-columns: repeat(auto-fill, minmax(200px, 1fr))</code>
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '16px',
            padding: '16px',
            backgroundColor: '#F5F5F5',
            borderRadius: '8px',
          }}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              style={{
                padding: '32px 16px',
                backgroundColor: '#3296FF',
                color: 'white',
                borderRadius: '4px',
                textAlign: 'center',
                fontSize: '12px',
              }}
            >
              Card {i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};
