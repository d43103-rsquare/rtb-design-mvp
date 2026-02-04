import type { Meta, StoryObj } from '@storybook/react';
import { Toggle } from '@/components/ui/toggle';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Components/Toggle',
  component: Toggle,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['default', 'sm'],
      description: 'Toggle 크기',
    },
    disabled: {
      control: 'boolean',
      description: '비활성화 상태',
    },
    defaultChecked: {
      control: 'boolean',
      description: '기본 체크 상태',
    },
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  args: {
    size: 'default',
  },
};

// All Sizes
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Toggle size="default" id="size-default" />
        <Label htmlFor="size-default">Default (24px height)</Label>
      </div>
      <div className="flex items-center gap-4">
        <Toggle size="sm" id="size-sm" />
        <Label htmlFor="size-sm">Small (20px height)</Label>
      </div>
    </div>
  ),
};

// States
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Toggle id="unchecked" />
        <Label htmlFor="unchecked">Unchecked</Label>
      </div>
      <div className="flex items-center gap-4">
        <Toggle id="checked" defaultChecked />
        <Label htmlFor="checked">Checked</Label>
      </div>
      <div className="flex items-center gap-4">
        <Toggle id="disabled-off" disabled />
        <Label htmlFor="disabled-off" className="opacity-50">Disabled (Off)</Label>
      </div>
      <div className="flex items-center gap-4">
        <Toggle id="disabled-on" disabled defaultChecked />
        <Label htmlFor="disabled-on" className="opacity-50">Disabled (On)</Label>
      </div>
    </div>
  ),
};

// With Description
export const WithDescription: Story = {
  render: () => (
    <div className="space-y-6 w-[320px]">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Label htmlFor="notifications" className="font-medium">Push Notifications</Label>
          <p className="text-sm text-[var(--muted-foreground)]">
            Receive notifications about new messages and updates.
          </p>
        </div>
        <Toggle id="notifications" defaultChecked />
      </div>
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Label htmlFor="marketing" className="font-medium">Marketing Emails</Label>
          <p className="text-sm text-[var(--muted-foreground)]">
            Receive emails about new products and features.
          </p>
        </div>
        <Toggle id="marketing" />
      </div>
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Label htmlFor="security" className="font-medium">Security Alerts</Label>
          <p className="text-sm text-[var(--muted-foreground)]">
            Get notified about security issues.
          </p>
        </div>
        <Toggle id="security" defaultChecked />
      </div>
    </div>
  ),
};

// Settings Example
export const SettingsExample: Story = {
  render: () => (
    <div className="w-[400px] rounded-[var(--radius-lg)] border border-[var(--border)] p-6">
      <h3 className="text-lg font-semibold mb-4">Settings</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between py-2 border-b border-[var(--border)]">
          <Label htmlFor="dark-mode">Dark Mode</Label>
          <Toggle id="dark-mode" />
        </div>
        <div className="flex items-center justify-between py-2 border-b border-[var(--border)]">
          <Label htmlFor="sound">Sound Effects</Label>
          <Toggle id="sound" defaultChecked />
        </div>
        <div className="flex items-center justify-between py-2 border-b border-[var(--border)]">
          <Label htmlFor="auto-save">Auto Save</Label>
          <Toggle id="auto-save" defaultChecked />
        </div>
        <div className="flex items-center justify-between py-2">
          <Label htmlFor="analytics">Analytics</Label>
          <Toggle id="analytics" />
        </div>
      </div>
    </div>
  ),
};
