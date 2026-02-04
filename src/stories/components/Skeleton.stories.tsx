import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from '@/components/ui/skeleton';

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Skeleton className="h-4 w-[250px]" />
      <Skeleton className="h-4 w-[200px]" />
    </div>
  ),
};

// Shape Variants
export const ShapeVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <p className="mb-2 text-sm font-medium">Rectangle (default)</p>
        <div className="flex gap-4">
          <Skeleton shape="rectangle" size="sm" />
          <Skeleton shape="rectangle" size="default" />
          <Skeleton shape="rectangle" size="lg" />
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-medium">Circle</p>
        <div className="flex items-center gap-4">
          <Skeleton shape="circle" size="sm" />
          <Skeleton shape="circle" size="default" />
          <Skeleton shape="circle" size="lg" />
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-medium">Text</p>
        <div className="flex flex-col gap-2 w-[300px]">
          <Skeleton shape="text" size="sm" />
          <Skeleton shape="text" size="default" />
          <Skeleton shape="text" size="lg" />
        </div>
      </div>
    </div>
  ),
};

// Size Presets
export const SizePresets: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <p className="mb-2 text-sm font-medium">Small (sm)</p>
        <div className="flex items-center gap-4">
          <Skeleton shape="rectangle" size="sm" />
          <Skeleton shape="circle" size="sm" />
          <div className="w-[100px]">
            <Skeleton shape="text" size="sm" />
          </div>
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-medium">Default</p>
        <div className="flex items-center gap-4">
          <Skeleton shape="rectangle" size="default" />
          <Skeleton shape="circle" size="default" />
          <div className="w-[200px]">
            <Skeleton shape="text" size="default" />
          </div>
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-medium">Large (lg)</p>
        <div className="flex items-center gap-4">
          <Skeleton shape="rectangle" size="lg" />
          <Skeleton shape="circle" size="lg" />
          <div className="w-[300px]">
            <Skeleton shape="text" size="lg" />
          </div>
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-medium">Full Width</p>
        <Skeleton shape="rectangle" size="full" className="h-16" />
      </div>
    </div>
  ),
};

// Card Skeleton
export const CardSkeleton: Story = {
  render: () => (
    <div className="flex flex-col space-y-3">
      <Skeleton className="h-[125px] w-[250px] rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  ),
};

// Profile Skeleton
export const ProfileSkeleton: Story = {
  render: () => (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[150px]" />
        <Skeleton className="h-4 w-[100px]" />
      </div>
    </div>
  ),
};

// Form Skeleton
export const FormSkeleton: Story = {
  render: () => (
    <div className="w-[300px] space-y-4">
      <div className="space-y-2">
        <Skeleton className="h-4 w-[80px]" />
        <Skeleton className="h-10 w-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-[60px]" />
        <Skeleton className="h-10 w-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-[100px]" />
        <Skeleton className="h-20 w-full" />
      </div>
      <Skeleton className="h-10 w-full" />
    </div>
  ),
};

// Table Skeleton
export const TableSkeleton: Story = {
  render: () => (
    <div className="w-[500px] space-y-4">
      {/* Header */}
      <div className="flex gap-4">
        <Skeleton className="h-4 w-[100px]" />
        <Skeleton className="h-4 w-[150px]" />
        <Skeleton className="h-4 w-[100px]" />
        <Skeleton className="h-4 w-[80px]" />
      </div>
      {/* Rows */}
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex gap-4">
          <Skeleton className="h-4 w-[100px]" />
          <Skeleton className="h-4 w-[150px]" />
          <Skeleton className="h-4 w-[100px]" />
          <Skeleton className="h-4 w-[80px]" />
        </div>
      ))}
    </div>
  ),
};

// List Skeleton
export const ListSkeleton: Story = {
  render: () => (
    <div className="w-[300px] space-y-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="flex items-center space-x-4">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-3 w-[80%]" />
          </div>
        </div>
      ))}
    </div>
  ),
};

// Dashboard Skeleton
export const DashboardSkeleton: Story = {
  render: () => (
    <div className="w-[600px] space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-4 border border-[var(--border)] rounded-[var(--radius-lg)]">
            <Skeleton className="h-4 w-[60px] mb-2" />
            <Skeleton className="h-8 w-[100px]" />
          </div>
        ))}
      </div>
      {/* Chart */}
      <div className="p-4 border border-[var(--border)] rounded-[var(--radius-lg)]">
        <Skeleton className="h-4 w-[120px] mb-4" />
        <Skeleton className="h-[200px] w-full" />
      </div>
      {/* Table */}
      <div className="p-4 border border-[var(--border)] rounded-[var(--radius-lg)]">
        <Skeleton className="h-4 w-[150px] mb-4" />
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-4">
              <Skeleton className="h-4 w-[150px]" />
              <Skeleton className="h-4 w-[100px]" />
              <Skeleton className="h-4 w-[80px]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};

// Media Card Skeleton
export const MediaCardSkeleton: Story = {
  render: () => (
    <div className="w-[320px] border border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden">
      <Skeleton className="h-[180px] w-full rounded-none" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-5 w-[80%]" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[60%]" />
        <div className="flex justify-between items-center pt-2">
          <Skeleton className="h-8 w-[80px]" />
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
      </div>
    </div>
  ),
};
