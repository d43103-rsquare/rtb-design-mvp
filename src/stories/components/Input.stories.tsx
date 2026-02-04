import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Search from '@mui/icons-material/Search';
import Email from '@mui/icons-material/Email';

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['lg', 'default', 'sm'],
      description: 'Input 크기 (lg: Large, default: Medium, sm: Small)',
    },
    variant: {
      control: 'select',
      options: ['default', 'error'],
      description: 'Input 상태',
    },
    disabled: {
      control: 'boolean',
      description: '비활성화 상태',
    },
    placeholder: {
      control: 'text',
      description: '플레이스홀더 텍스트',
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
    size: 'default',
  },
};

// All Sizes (Figma Spec 기준)
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[320px]">
      <div>
        <Label className="mb-2 block text-sm text-[var(--muted-foreground)]">Large (48px, radius-lg, px-4)</Label>
        <Input size="lg" placeholder="Large input" />
      </div>
      <div>
        <Label className="mb-2 block text-sm text-[var(--muted-foreground)]">Default (40px, radius-md, px-3)</Label>
        <Input size="default" placeholder="Default input" />
      </div>
      <div>
        <Label className="mb-2 block text-sm text-[var(--muted-foreground)]">Small (32px, radius-sm, px-2)</Label>
        <Input size="sm" placeholder="Small input" />
      </div>
    </div>
  ),
};

// States
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[320px]">
      <div>
        <Label className="mb-2 block">Default</Label>
        <Input placeholder="Default state" />
      </div>
      <div>
        <Label className="mb-2 block">Error</Label>
        <Input variant="error" placeholder="Error state" />
      </div>
      <div>
        <Label className="mb-2 block">Disabled</Label>
        <Input disabled placeholder="Disabled state" />
      </div>
    </div>
  ),
};

// With Labels
export const WithLabels: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[320px]">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="name@example.com" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" placeholder="Enter password" />
      </div>
    </div>
  ),
};

// Input Types
export const InputTypes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[320px]">
      <div className="space-y-2">
        <Label>Text</Label>
        <Input type="text" placeholder="Text input" />
      </div>
      <div className="space-y-2">
        <Label>Email</Label>
        <Input type="email" placeholder="email@example.com" />
      </div>
      <div className="space-y-2">
        <Label>Password</Label>
        <Input type="password" placeholder="Password" />
      </div>
      <div className="space-y-2">
        <Label>Number</Label>
        <Input type="number" placeholder="0" />
      </div>
      <div className="space-y-2">
        <Label>Search</Label>
        <Input type="search" placeholder="Search..." />
      </div>
    </div>
  ),
};

// With Icons (using built-in leftIcon/rightIcon props)
export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[320px]">
      <div className="space-y-2">
        <Label>Left Icon (Large)</Label>
        <Input size="lg" leftIcon={<Search />} placeholder="Search..." />
      </div>
      <div className="space-y-2">
        <Label>Left Icon (Default)</Label>
        <Input leftIcon={<Search />} placeholder="Search..." />
      </div>
      <div className="space-y-2">
        <Label>Left Icon (Small)</Label>
        <Input size="sm" leftIcon={<Search />} placeholder="Search..." />
      </div>
      <div className="space-y-2">
        <Label>Right Icon</Label>
        <Input rightIcon={<Email />} placeholder="email@example.com" />
      </div>
    </div>
  ),
};

// With Unit/Suffix
export const WithUnit: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[320px]">
      <div className="space-y-2">
        <Label>Currency (Large)</Label>
        <Input size="lg" unit="원" placeholder="금액 입력" type="number" />
      </div>
      <div className="space-y-2">
        <Label>Currency (Default)</Label>
        <Input unit="원" placeholder="금액 입력" type="number" />
      </div>
      <div className="space-y-2">
        <Label>Currency (Small)</Label>
        <Input size="sm" unit="원" placeholder="금액 입력" type="number" />
      </div>
      <div className="space-y-2">
        <Label>Weight</Label>
        <Input unit="kg" placeholder="무게 입력" type="number" />
      </div>
      <div className="space-y-2">
        <Label>Percentage</Label>
        <Input unit="%" placeholder="비율 입력" type="number" />
      </div>
    </div>
  ),
};

// File Input
export const FileInput: Story = {
  render: () => (
    <div className="w-[320px]">
      <Label htmlFor="file" className="mb-2 block">Upload File</Label>
      <Input id="file" type="file" />
    </div>
  ),
};
