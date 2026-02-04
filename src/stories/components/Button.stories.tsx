import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@/components/ui/button';
import Email from '@mui/icons-material/Email';
import ChevronRight from '@mui/icons-material/ChevronRight';
import ChevronLeft from '@mui/icons-material/ChevronLeft';
import Add from '@mui/icons-material/Add';
import Download from '@mui/icons-material/Download';
import Send from '@mui/icons-material/Send';
import Delete from '@mui/icons-material/Delete';
import Settings from '@mui/icons-material/Settings';

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outline', 'secondary', 'secondary-outline', 'tertiary', 'destructive', 'destructive-outline', 'ghost', 'link'],
      description: '버튼 스타일 변형',
    },
    size: {
      control: 'select',
      options: ['lg', 'default', 'sm', 'xs', 'icon-lg', 'icon-md', 'icon-sm', 'icon-xs'],
      description: '버튼 크기',
    },
    disabled: {
      control: 'boolean',
      description: '비활성화 상태',
    },
    loading: {
      control: 'boolean',
      description: '로딩 상태 (스피너 표시)',
    },
    density: {
      control: 'select',
      options: ['default', 'compact'],
      description: '밀도 (compact: 패딩 축소)',
    },
    asChild: {
      control: 'boolean',
      description: 'Slot 컴포넌트로 렌더링',
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  args: {
    children: 'Button',
    variant: 'default',
    size: 'default',
  },
};

// All Variants
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="default">Default</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="secondary-outline">Secondary Outline</Button>
      <Button variant="tertiary">Tertiary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="destructive-outline">Destructive Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
};

// All Sizes
export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button size="lg">Large</Button>
      <Button size="default">Default</Button>
      <Button size="sm">Small</Button>
      <Button size="xs">X-Small</Button>
    </div>
  ),
};

// With Left Icon (Figma icon-left)
export const WithLeftIcon: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-[var(--muted-foreground)]">leftIcon prop 사용</p>
      <div className="flex items-center gap-4">
        <Button leftIcon={<Email />}>Login with Email</Button>
        <Button variant="outline" leftIcon={<Download />}>Download</Button>
        <Button variant="secondary" leftIcon={<Add />}>Add Item</Button>
        <Button variant="destructive" leftIcon={<Delete />}>Delete</Button>
      </div>
    </div>
  ),
};

// With Right Icon (Figma icon-right)
export const WithRightIcon: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-[var(--muted-foreground)]">rightIcon prop 사용</p>
      <div className="flex items-center gap-4">
        <Button rightIcon={<ChevronRight />}>Next</Button>
        <Button variant="outline" rightIcon={<Send />}>Send</Button>
        <Button variant="secondary" rightIcon={<Settings />}>Settings</Button>
      </div>
    </div>
  ),
};

// With Both Icons (Figma icon-left + icon-right)
export const WithBothIcons: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-[var(--muted-foreground)]">leftIcon + rightIcon props 사용</p>
      <div className="flex items-center gap-4">
        <Button leftIcon={<ChevronLeft />} rightIcon={<ChevronRight />}>Navigate</Button>
        <Button variant="outline" leftIcon={<Email />} rightIcon={<Send />}>Compose</Button>
      </div>
    </div>
  ),
};

// Icon Buttons (Square)
export const IconButtons: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-[var(--muted-foreground)]">아이콘 전용 버튼 (정사각형)</p>
      <div className="flex items-center gap-4">
        <Button size="icon-lg"><Add /></Button>
        <Button size="icon-md"><Add /></Button>
        <Button size="icon-sm"><Add /></Button>
        <Button size="icon-xs"><Add /></Button>
      </div>
      <div className="flex items-center gap-4">
        <Button size="icon-lg" variant="outline"><Settings /></Button>
        <Button size="icon-md" variant="secondary"><Download /></Button>
        <Button size="icon-sm" variant="destructive"><Delete /></Button>
        <Button size="icon-xs" variant="ghost"><Email /></Button>
      </div>
    </div>
  ),
};

// Loading State (새로운 loading prop 사용)
export const Loading: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-[var(--muted-foreground)]">loading prop 사용 (자동으로 disabled + 스피너)</p>
      <div className="flex gap-4">
        <Button loading>Please wait</Button>
        <Button variant="outline" loading>Loading...</Button>
        <Button variant="secondary" loading>Processing</Button>
        <Button variant="destructive" loading>Deleting</Button>
      </div>
      <div className="flex gap-4">
        <Button size="sm" loading>Small Loading</Button>
        <Button size="xs" loading>XS Loading</Button>
      </div>
    </div>
  ),
};

// Density Comparison (Figma density prop)
export const DensityComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-sm text-[var(--muted-foreground)] mb-2">Default Density</p>
        <div className="flex gap-2">
          <Button leftIcon={<Add />}>Add Item</Button>
          <Button variant="outline" rightIcon={<ChevronRight />}>Next</Button>
        </div>
      </div>
      <div>
        <p className="text-sm text-[var(--muted-foreground)] mb-2">Compact Density (패딩 축소)</p>
        <div className="flex gap-2">
          <Button density="compact" leftIcon={<Add />}>Add Item</Button>
          <Button density="compact" variant="outline" rightIcon={<ChevronRight />}>Next</Button>
        </div>
      </div>
    </div>
  ),
};

// Disabled State
export const Disabled: Story = {
  render: () => (
    <div className="flex gap-4">
      <Button disabled>Disabled</Button>
      <Button variant="outline" disabled>Disabled</Button>
      <Button variant="secondary" disabled>Disabled</Button>
      <Button variant="destructive" disabled>Disabled</Button>
    </div>
  ),
};

// Size Comparison (Figma 스펙 기준)
export const SizeComparison: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-[var(--muted-foreground)] mb-2">Large (48px, radius-lg, px-4, gap-2)</p>
        <div className="flex items-center gap-2">
          <Button size="lg" variant="default">Large Button</Button>
          <Button size="lg" variant="default" leftIcon={<Add />}>With Icon</Button>
          <Button size="icon-lg" variant="default"><Add /></Button>
        </div>
      </div>
      <div>
        <p className="text-sm text-[var(--muted-foreground)] mb-2">Default/Medium (40px, radius-md, px-3, gap-1.5)</p>
        <div className="flex items-center gap-2">
          <Button size="default" variant="default">Default Button</Button>
          <Button size="default" variant="default" leftIcon={<Add />}>With Icon</Button>
          <Button size="icon-md" variant="default"><Add /></Button>
        </div>
      </div>
      <div>
        <p className="text-sm text-[var(--muted-foreground)] mb-2">Small (32px, radius-sm, px-2, gap-1)</p>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="default">Small Button</Button>
          <Button size="sm" variant="default" leftIcon={<Add />}>With Icon</Button>
          <Button size="icon-sm" variant="default"><Add /></Button>
        </div>
      </div>
      <div>
        <p className="text-sm text-[var(--muted-foreground)] mb-2">X-Small (24px, radius-xs, px-1.5, gap-1)</p>
        <div className="flex items-center gap-2">
          <Button size="xs" variant="default">X-Small Button</Button>
          <Button size="xs" variant="default" leftIcon={<Add />}>With Icon</Button>
          <Button size="icon-xs" variant="default"><Add /></Button>
        </div>
      </div>
    </div>
  ),
};
