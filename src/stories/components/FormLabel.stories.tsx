import type { Meta, StoryObj } from '@storybook/react';
import { FormLabel } from '@/components/ui/form-label';
import { Input } from '@/components/ui/input';

const meta = {
  title: 'Components/FormLabel',
  component: FormLabel,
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
    error: {
      control: 'boolean',
      description: '오류 상태',
    },
  },
} satisfies Meta<typeof FormLabel>;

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
        <FormLabel size="lg" className="mb-2 block">Large Label</FormLabel>
        <Input size="lg" placeholder="Large input" />
      </div>
      <div>
        <FormLabel size="default" className="mb-2 block">Default Label</FormLabel>
        <Input placeholder="Default input" />
      </div>
      <div>
        <FormLabel size="sm" className="mb-2 block">Small Label</FormLabel>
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
        <FormLabel required className="mb-2 block">Name</FormLabel>
        <Input placeholder="Enter your name" />
      </div>
      <div>
        <FormLabel required className="mb-2 block">Email</FormLabel>
        <Input type="email" placeholder="Enter your email" />
      </div>
      <div>
        <FormLabel className="mb-2 block">Phone (Optional)</FormLabel>
        <Input type="tel" placeholder="Enter phone number" />
      </div>
    </div>
  ),
};

// Error State
export const ErrorState: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[280px]">
      <div>
        <FormLabel required error className="mb-2 block">Email</FormLabel>
        <Input variant="error" placeholder="Enter your email" />
        <p className="text-sm text-[var(--destructive)] mt-1">
          Please enter a valid email address.
        </p>
      </div>
      <div>
        <FormLabel required error className="mb-2 block">Password</FormLabel>
        <Input variant="error" type="password" placeholder="Enter password" />
        <p className="text-sm text-[var(--destructive)] mt-1">
          Password must be at least 8 characters.
        </p>
      </div>
    </div>
  ),
};

// With Helper Text
export const WithHelperText: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-[320px]">
      <div>
        <FormLabel required className="mb-2 block">Username</FormLabel>
        <Input placeholder="Enter username" />
        <p className="text-sm text-[var(--muted-foreground)] mt-1">
          Must be 3-20 characters long.
        </p>
      </div>
      <div>
        <FormLabel required className="mb-2 block">Password</FormLabel>
        <Input type="password" placeholder="Enter password" />
        <p className="text-sm text-[var(--muted-foreground)] mt-1">
          Use at least 8 characters with letters, numbers, and symbols.
        </p>
      </div>
    </div>
  ),
};

// Complete Form Example
export const CompleteFormExample: Story = {
  render: () => (
    <div className="w-[350px] p-6 border border-[var(--border)] rounded-[var(--radius-lg)]">
      <h3 className="text-lg font-semibold mb-4">Create Account</h3>
      <div className="space-y-4">
        <div>
          <FormLabel required size="sm" className="mb-1.5 block">Full Name</FormLabel>
          <Input placeholder="John Doe" />
        </div>
        <div>
          <FormLabel required size="sm" className="mb-1.5 block">Email Address</FormLabel>
          <Input type="email" placeholder="john@example.com" />
        </div>
        <div>
          <FormLabel required size="sm" error className="mb-1.5 block">Password</FormLabel>
          <Input type="password" variant="error" placeholder="Create password" />
          <p className="text-xs text-[var(--destructive)] mt-1">
            Password is too weak.
          </p>
        </div>
        <div>
          <FormLabel size="sm" className="mb-1.5 block">Company (Optional)</FormLabel>
          <Input placeholder="Company name" />
        </div>
      </div>
    </div>
  ),
};
