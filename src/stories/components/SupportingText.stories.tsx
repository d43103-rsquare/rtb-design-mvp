import type { Meta, StoryObj } from '@storybook/react';
import { SupportingText } from '@/components/ui/supporting-text';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Components/SupportingText',
  component: SupportingText,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'error', 'success', 'warning'],
    },
  },
} satisfies Meta<typeof SupportingText>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  args: {
    children: 'This is a helpful hint for the user.',
    variant: 'default',
  },
};

// Error
export const Error: Story = {
  args: {
    children: 'This field is required.',
    variant: 'error',
  },
};

// Success
export const Success: Story = {
  args: {
    children: 'Your input has been validated successfully.',
    variant: 'success',
  },
};

// Warning
export const Warning: Story = {
  args: {
    children: 'This action cannot be undone.',
    variant: 'warning',
  },
};

// All Variants
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <SupportingText variant="default">
        Default supporting text
      </SupportingText>
      <SupportingText variant="error">
        Error supporting text
      </SupportingText>
      <SupportingText variant="success">
        Success supporting text
      </SupportingText>
      <SupportingText variant="warning">
        Warning supporting text
      </SupportingText>
    </div>
  ),
};

// With Form Field
export const WithFormField: Story = {
  render: () => (
    <div className="w-[300px] space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="Enter your email" />
        <SupportingText>We'll never share your email.</SupportingText>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" placeholder="Enter password" />
        <SupportingText variant="error">
          Password must be at least 8 characters.
        </SupportingText>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="username">Username</Label>
        <Input id="username" placeholder="Enter username" defaultValue="johndoe" />
        <SupportingText variant="success">
          Username is available!
        </SupportingText>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="account">Account ID</Label>
        <Input id="account" placeholder="Enter account ID" />
        <SupportingText variant="warning">
          Changing this will affect all linked services.
        </SupportingText>
      </div>
    </div>
  ),
};

// Long Text
export const LongText: Story = {
  args: {
    children:
      'This is a longer supporting text that provides more detailed information to help the user understand what they need to do. It might span multiple lines depending on the container width.',
    variant: 'default',
  },
  decorators: [
    (Story) => (
      <div className="w-[300px]">
        <Story />
      </div>
    ),
  ],
};
