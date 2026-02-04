import type { Meta, StoryObj } from '@storybook/react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';

const meta = {
  title: 'Components/Label',
  component: Label,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['lg', 'default', 'sm'],
      description: 'Label 크기',
    },
    required: {
      control: 'boolean',
      description: '필수 표시 (*)',
    },
  },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  args: {
    children: 'Email',
  },
};

// All Sizes
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-[280px]">
      <div>
        <Label size="lg" className="mb-2 block">Large Label</Label>
        <Input size="lg" placeholder="Large input" />
      </div>
      <div>
        <Label size="default" className="mb-2 block">Default Label</Label>
        <Input placeholder="Default input" />
      </div>
      <div>
        <Label size="sm" className="mb-2 block">Small Label</Label>
        <Input placeholder="Small input" />
      </div>
    </div>
  ),
};

// Required
export const Required: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[280px]">
      <div>
        <Label required className="mb-2 block">Name</Label>
        <Input placeholder="Enter your name" />
      </div>
      <div>
        <Label required className="mb-2 block">Email</Label>
        <Input type="email" placeholder="Enter your email" />
      </div>
      <div>
        <Label className="mb-2 block">Phone (Optional)</Label>
        <Input type="tel" placeholder="Enter phone number" />
      </div>
    </div>
  ),
};

// With Checkbox
export const WithCheckbox: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Checkbox id="terms" />
        <Label htmlFor="terms">Accept terms and conditions</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="newsletter" />
        <Label htmlFor="newsletter">Subscribe to newsletter</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="remember" defaultChecked />
        <Label htmlFor="remember">Remember me</Label>
      </div>
    </div>
  ),
};

// Disabled State
export const DisabledState: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[280px]">
      <div>
        <Label className="mb-2 block peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          Disabled Input
        </Label>
        <Input disabled placeholder="Cannot edit" className="peer" />
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="disabled-checkbox" disabled className="peer" />
        <Label htmlFor="disabled-checkbox" className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          Disabled checkbox
        </Label>
      </div>
    </div>
  ),
};

// Form Example
export const FormExample: Story = {
  render: () => (
    <div className="w-[350px] p-6 border border-[var(--border)] rounded-[var(--radius-lg)]">
      <h3 className="text-lg font-semibold mb-4">Sign Up</h3>
      <div className="space-y-4">
        <div>
          <Label required size="sm" className="mb-1.5 block">Full Name</Label>
          <Input placeholder="John Doe" />
        </div>
        <div>
          <Label required size="sm" className="mb-1.5 block">Email Address</Label>
          <Input type="email" placeholder="john@example.com" />
        </div>
        <div>
          <Label required size="sm" className="mb-1.5 block">Password</Label>
          <Input type="password" placeholder="Create password" />
          <p className="text-xs text-[var(--muted-foreground)] mt-1">
            Must be at least 8 characters long.
          </p>
        </div>
        <div className="flex items-start gap-2">
          <Checkbox id="terms-signup" className="mt-0.5" />
          <Label htmlFor="terms-signup" size="sm">
            I agree to the Terms of Service and Privacy Policy
          </Label>
        </div>
      </div>
    </div>
  ),
};

// Inline Labels
export const InlineLabels: Story = {
  render: () => (
    <div className="w-[400px] space-y-4">
      <div className="grid grid-cols-3 items-center gap-4">
        <Label htmlFor="name" className="text-right">Name</Label>
        <Input id="name" className="col-span-2" placeholder="Enter name" />
      </div>
      <div className="grid grid-cols-3 items-center gap-4">
        <Label htmlFor="email" className="text-right">Email</Label>
        <Input id="email" type="email" className="col-span-2" placeholder="Enter email" />
      </div>
      <div className="grid grid-cols-3 items-center gap-4">
        <Label htmlFor="phone" className="text-right">Phone</Label>
        <Input id="phone" type="tel" className="col-span-2" placeholder="Enter phone" />
      </div>
    </div>
  ),
};

// With Helper Text
export const WithHelperText: Story = {
  render: () => (
    <div className="w-[320px] space-y-6">
      <div>
        <Label required className="mb-2 block">Username</Label>
        <Input placeholder="Enter username" />
        <p className="text-sm text-[var(--muted-foreground)] mt-1">
          Must be 3-20 characters long.
        </p>
      </div>
      <div>
        <Label required className="mb-2 block">Password</Label>
        <Input type="password" placeholder="Enter password" />
        <p className="text-sm text-[var(--muted-foreground)] mt-1">
          Use at least 8 characters with letters, numbers, and symbols.
        </p>
      </div>
    </div>
  ),
};
