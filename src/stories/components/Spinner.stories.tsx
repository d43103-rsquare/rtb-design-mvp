import type { Meta, StoryObj } from '@storybook/react';
import { Spinner } from '@/components/ui/spinner';
import { Button } from '@/components/ui/button';

const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg', 'xl'],
      description: 'Spinner 크기',
    },
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'white'],
      description: 'Spinner 색상 변형',
    },
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  args: {
    size: 'default',
    variant: 'default',
  },
};

// All Sizes
export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-8">
      <div className="flex flex-col items-center gap-2">
        <Spinner size="sm" />
        <span className="text-xs text-[var(--muted-foreground)]">Small</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner size="default" />
        <span className="text-xs text-[var(--muted-foreground)]">Default</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner size="lg" />
        <span className="text-xs text-[var(--muted-foreground)]">Large</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner size="xl" />
        <span className="text-xs text-[var(--muted-foreground)]">X-Large</span>
      </div>
    </div>
  ),
};

// All Variants
export const AllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-8">
      <div className="flex flex-col items-center gap-2">
        <Spinner variant="default" size="lg" />
        <span className="text-xs text-[var(--muted-foreground)]">Default</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner variant="secondary" size="lg" />
        <span className="text-xs text-[var(--muted-foreground)]">Secondary</span>
      </div>
      <div className="flex flex-col items-center gap-2 bg-[var(--primary)] p-4 rounded-[var(--radius-md)]">
        <Spinner variant="white" size="lg" />
        <span className="text-xs text-white">White</span>
      </div>
    </div>
  ),
};

// Loading States
export const LoadingStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Spinner size="sm" />
        <span className="text-sm">Loading content...</span>
      </div>
      <div className="flex items-center gap-3">
        <Spinner size="default" />
        <span>Processing your request...</span>
      </div>
      <div className="flex items-center gap-3">
        <Spinner size="lg" />
        <span className="text-lg">Please wait...</span>
      </div>
    </div>
  ),
};

// In Button
export const InButton: Story = {
  render: () => (
    <div className="flex gap-4">
      <Button disabled>
        <Spinner size="sm" variant="white" />
        Loading...
      </Button>
      <Button variant="outline" disabled>
        <Spinner size="sm" />
        Processing...
      </Button>
      <Button variant="secondary" disabled>
        <Spinner size="sm" variant="secondary" />
        Please wait
      </Button>
    </div>
  ),
};

// Page Loading
export const PageLoading: Story = {
  render: () => (
    <div className="w-[300px] h-[200px] flex flex-col items-center justify-center gap-4 border border-[var(--border)] rounded-[var(--radius-lg)]">
      <Spinner size="xl" />
      <p className="text-[var(--muted-foreground)]">Loading page...</p>
    </div>
  ),
};

// Overlay Loading
export const OverlayLoading: Story = {
  render: () => (
    <div className="relative w-[300px] h-[200px] border border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden">
      <div className="p-4">
        <h4 className="font-medium mb-2">Content Area</h4>
        <p className="text-sm text-[var(--muted-foreground)]">
          This content is being loaded...
        </p>
      </div>
      <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    </div>
  ),
};
