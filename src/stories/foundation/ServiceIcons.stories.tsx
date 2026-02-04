import type { Meta, StoryObj } from '@storybook/react';
import {
  ServiceIcon,
  serviceIconMeta,
  type ServiceIconName,
} from '@/components/ui/service-icon';

const meta = {
  title: 'Foundation/ServiceIcons',
  component: ServiceIcon,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'select',
      options: Object.keys(serviceIconMeta),
      description: 'Service icon name',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the icon is disabled',
    },
    size: {
      control: { type: 'number', min: 16, max: 96, step: 8 },
      description: 'Icon size in pixels',
    },
  },
} satisfies Meta<typeof ServiceIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

// All service icons
const allIconNames = Object.keys(serviceIconMeta) as ServiceIconName[];

// Single icon playground
export const Default: Story = {
  args: {
    name: 'facility',
    size: 32,
    disabled: false,
  },
};

// Overview of all icons
export const Overview: Story = {
  render: () => (
    <div className="space-y-8 p-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Service Icons</h2>
        <p className="text-sm text-gray-600 mb-6">
          서비스 전반에서 기능/서비스를 식별하고 빠르게 탐색할 수 있도록 설계된 브랜드형 기능 아이콘 세트입니다.
          <br />
          내비게이션, 대시보드 타일, 서비스 런처 등에 사용되며, 일관된 크기·그리드·색 규칙을 따릅니다.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {allIconNames.map((name) => (
          <div
            key={name}
            className="flex flex-col items-center gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:shadow-md transition-shadow"
          >
            <ServiceIcon name={name} size={32} />
            <div className="text-center">
              <p className="text-sm font-medium text-gray-900">
                {serviceIconMeta[name].label}
              </p>
              <p className="text-xs text-gray-500">{name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
};

// Enabled vs Disabled comparison
export const EnabledDisabled: Story = {
  render: () => (
    <div className="space-y-8 p-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Enabled / Disabled States</h2>
        <p className="text-sm text-gray-600 mb-6">
          아이콘은 활성(enabled)과 비활성(disabled) 두 가지 상태를 가집니다.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                Icon Name
              </th>
              <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">
                Enabled
              </th>
              <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">
                Disabled
              </th>
            </tr>
          </thead>
          <tbody>
            {allIconNames.map((name) => (
              <tr key={name} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4">
                  <span className="text-sm font-medium text-gray-900">
                    {serviceIconMeta[name].label}
                  </span>
                  <span className="ml-2 text-xs text-gray-500">({name})</span>
                </td>
                <td className="py-3 px-4 text-center">
                  <div className="inline-flex items-center justify-center p-2 rounded-lg bg-white border border-gray-100">
                    <ServiceIcon name={name} size={32} />
                  </div>
                </td>
                <td className="py-3 px-4 text-center">
                  <div className="inline-flex items-center justify-center p-2 rounded-lg bg-gray-100">
                    <ServiceIcon name={name} size={32} disabled />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  ),
};

// Icon sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-8 p-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Icon Sizes</h2>
        <p className="text-sm text-gray-600 mb-6">
          서비스 아이콘은 다양한 크기로 사용할 수 있습니다. 기본 크기는 32px입니다.
        </p>
      </div>

      <div className="flex items-end gap-8">
        {[16, 24, 32, 48, 64].map((size) => (
          <div key={size} className="flex flex-col items-center gap-3">
            <div className="flex items-center justify-center p-3 rounded-xl bg-white border border-gray-200">
              <ServiceIcon name="facility" size={size} />
            </div>
            <span className="text-xs font-medium text-gray-600">{size}px</span>
          </div>
        ))}
      </div>
    </div>
  ),
};

// Color system documentation
export const ColorSystem: Story = {
  render: () => (
    <div className="space-y-8 p-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Color System</h2>
        <p className="text-sm text-gray-600 mb-6">
          서비스 아이콘은 일관된 컬러 시스템을 사용합니다.
        </p>
      </div>

      <div className="grid gap-4 max-w-lg">
        <div className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 bg-white">
          <div
            className="w-12 h-12 rounded-lg"
            style={{ backgroundColor: 'var(--color-icon-primary, #5534e1)' }}
          />
          <div>
            <p className="font-semibold text-gray-900">Primary</p>
            <p className="text-sm text-gray-600">
              <code className="text-xs bg-gray-100 px-1 py-0.5 rounded">--color-icon-primary</code>
              <span className="ml-2 text-gray-400">#5534e1</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">메인 서비스 색상</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 bg-white">
          <div
            className="w-12 h-12 rounded-lg"
            style={{ backgroundColor: 'var(--color-icon-primary-light, #785fe7)' }}
          />
          <div>
            <p className="font-semibold text-gray-900">Primary Light</p>
            <p className="text-sm text-gray-600">
              <code className="text-xs bg-gray-100 px-1 py-0.5 rounded">--color-icon-primary-light</code>
              <span className="ml-2 text-gray-400">#785fe7</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">밝은 프라이머리 색상</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 bg-white">
          <div
            className="w-12 h-12 rounded-lg"
            style={{ backgroundColor: 'var(--color-icon-secondary, #23d35e)' }}
          />
          <div>
            <p className="font-semibold text-gray-900">Secondary (Accent)</p>
            <p className="text-sm text-gray-600">
              <code className="text-xs bg-gray-100 px-1 py-0.5 rounded">--color-icon-secondary</code>
              <span className="ml-2 text-gray-400">#23d35e</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">보조 기능 또는 강조 포인트</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 bg-white">
          <div
            className="w-12 h-12 rounded-lg border border-gray-300"
            style={{ backgroundColor: 'var(--color-icon-white, #ffffff)' }}
          />
          <div>
            <p className="font-semibold text-gray-900">White</p>
            <p className="text-sm text-gray-600">
              <code className="text-xs bg-gray-100 px-1 py-0.5 rounded">--color-icon-white</code>
              <span className="ml-2 text-gray-400">#ffffff</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">내부 디테일 요소</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 bg-white">
          <div
            className="w-12 h-12 rounded-lg"
            style={{ backgroundColor: 'var(--color-icon-disabled, #9E9E9E)' }}
          />
          <div>
            <p className="font-semibold text-gray-900">Disabled</p>
            <p className="text-sm text-gray-600">
              <code className="text-xs bg-gray-100 px-1 py-0.5 rounded">--color-icon-disabled</code>
              <span className="ml-2 text-gray-400">#9E9E9E</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">비활성 또는 서브 기능</p>
          </div>
        </div>
      </div>
    </div>
  ),
};

// Dashboard tile example
export const DashboardTiles: Story = {
  render: () => (
    <div className="space-y-8 p-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Dashboard Tiles Example</h2>
        <p className="text-sm text-gray-600 mb-6">
          대시보드 타일 형태로 서비스 아이콘을 사용하는 예시입니다.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-3xl">
        {allIconNames.slice(0, 8).map((name) => (
          <button
            key={name}
            className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all cursor-pointer group"
          >
            <div className="p-3 rounded-xl bg-gray-50 group-hover:bg-primary-50 transition-colors">
              <ServiceIcon name={name} size={40} />
            </div>
            <span className="text-sm font-medium text-gray-900 group-hover:text-primary-700">
              {serviceIconMeta[name].label}
            </span>
          </button>
        ))}
      </div>
    </div>
  ),
};

// Side navigation example
export const SideNavigationExample: Story = {
  render: () => (
    <div className="space-y-8 p-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Side Navigation Example</h2>
        <p className="text-sm text-gray-600 mb-6">
          사이드 내비게이션에서 서비스 아이콘을 사용하는 예시입니다.
        </p>
      </div>

      <div className="w-64 bg-white rounded-xl border border-gray-200 p-4">
        <div className="space-y-1">
          {allIconNames.slice(0, 6).map((name, index) => (
            <button
              key={name}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                index === 0
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <ServiceIcon name={name} size={20} disabled={index > 3} />
              <span className="text-sm font-medium">{serviceIconMeta[name].label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  ),
};

// Naming convention
export const NamingConvention: Story = {
  render: () => (
    <div className="space-y-8 p-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Naming Convention</h2>
        <p className="text-sm text-gray-600 mb-6">
          서비스 아이콘의 명명 규칙입니다.
        </p>
      </div>

      <div className="space-y-4 max-w-lg">
        <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
          <p className="font-mono text-sm text-gray-900 mb-2">
            구조: <code className="bg-white px-2 py-1 rounded border">service/&lt;service&gt;</code>
          </p>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            <li>모든 이름은 <strong>kebab-case</strong>로 작성</li>
            <li>크기, 테마 등의 접미사는 포함하지 않음</li>
          </ul>
        </div>

        <div className="overflow-hidden rounded-lg border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Name</th>
                <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Label</th>
                <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Usage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {allIconNames.map((name) => (
                <tr key={name} className="hover:bg-gray-50">
                  <td className="px-4 py-2">
                    <code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">{name}</code>
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-900">
                    {serviceIconMeta[name].label}
                  </td>
                  <td className="px-4 py-2 text-xs text-gray-500">
                    {serviceIconMeta[name].description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  ),
};
