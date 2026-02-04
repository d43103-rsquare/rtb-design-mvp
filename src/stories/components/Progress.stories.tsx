import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from '@/components/ui/progress';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Components/Progress',
  component: Progress,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 100 },
      description: '진행률 값 (0-100)',
    },
    size: {
      control: 'select',
      options: ['lg', 'default', 'sm'],
      description: 'Progress bar 크기',
    },
    variant: {
      control: 'select',
      options: ['default', 'success', 'warning', 'error'],
      description: 'Progress bar 색상 변형',
    },
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  args: {
    value: 60,
    className: 'w-[300px]',
  },
};

// All Sizes
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-[300px]">
      <div>
        <Label className="mb-2 block">Large</Label>
        <Progress value={60} size="lg" />
      </div>
      <div>
        <Label className="mb-2 block">Default</Label>
        <Progress value={60} size="default" />
      </div>
      <div>
        <Label className="mb-2 block">Small</Label>
        <Progress value={60} size="sm" />
      </div>
    </div>
  ),
};

// All Variants
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-[300px]">
      <div>
        <Label className="mb-2 block">Default (Primary)</Label>
        <Progress value={60} variant="default" />
      </div>
      <div>
        <Label className="mb-2 block">Success</Label>
        <Progress value={100} variant="success" />
      </div>
      <div>
        <Label className="mb-2 block">Warning</Label>
        <Progress value={75} variant="warning" />
      </div>
      <div>
        <Label className="mb-2 block">Error</Label>
        <Progress value={30} variant="error" />
      </div>
    </div>
  ),
};

// Progress States
export const ProgressStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-[300px]">
      <div>
        <div className="flex justify-between mb-2">
          <Label>Not Started</Label>
          <span className="text-sm text-[var(--muted-foreground)]">0%</span>
        </div>
        <Progress value={0} />
      </div>
      <div>
        <div className="flex justify-between mb-2">
          <Label>In Progress</Label>
          <span className="text-sm text-[var(--muted-foreground)]">45%</span>
        </div>
        <Progress value={45} />
      </div>
      <div>
        <div className="flex justify-between mb-2">
          <Label>Almost Done</Label>
          <span className="text-sm text-[var(--muted-foreground)]">80%</span>
        </div>
        <Progress value={80} variant="warning" />
      </div>
      <div>
        <div className="flex justify-between mb-2">
          <Label>Complete</Label>
          <span className="text-sm text-[var(--muted-foreground)]">100%</span>
        </div>
        <Progress value={100} variant="success" />
      </div>
    </div>
  ),
};

// Upload Progress Example
export const UploadProgress: Story = {
  render: () => (
    <div className="w-[350px] p-4 rounded-[var(--radius-lg)] border border-[var(--border)]">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--muted)] flex items-center justify-center">
          📄
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium">document.pdf</p>
          <p className="text-xs text-[var(--muted-foreground)]">2.4 MB</p>
        </div>
        <span className="text-sm font-medium">73%</span>
      </div>
      <Progress value={73} size="sm" />
    </div>
  ),
};

// Storage Usage
export const StorageUsage: Story = {
  render: () => (
    <div className="w-[300px] p-4 rounded-[var(--radius-lg)] border border-[var(--border)]">
      <h4 className="font-medium mb-4">Storage Usage</h4>
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Documents</span>
            <span className="text-[var(--muted-foreground)]">4.2 GB</span>
          </div>
          <Progress value={42} size="sm" />
        </div>
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Images</span>
            <span className="text-[var(--muted-foreground)]">2.8 GB</span>
          </div>
          <Progress value={28} size="sm" variant="success" />
        </div>
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Videos</span>
            <span className="text-[var(--muted-foreground)]">8.5 GB</span>
          </div>
          <Progress value={85} size="sm" variant="warning" />
        </div>
        <div className="pt-2 border-t border-[var(--border)]">
          <div className="flex justify-between text-sm font-medium">
            <span>Total</span>
            <span>15.5 GB / 20 GB</span>
          </div>
        </div>
      </div>
    </div>
  ),
};
