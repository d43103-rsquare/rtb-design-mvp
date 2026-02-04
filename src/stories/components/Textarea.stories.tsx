import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['lg', 'default'],
      description: 'Textarea 크기',
    },
    variant: {
      control: 'select',
      options: ['default', 'error'],
      description: 'Textarea 상태',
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
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  args: {
    placeholder: 'Type your message here.',
    className: 'w-[320px]',
  },
};

// All Sizes
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-[320px]">
      <div>
        <Label className="mb-2 block">Large</Label>
        <Textarea size="lg" placeholder="Large textarea (120px min-height)" />
      </div>
      <div>
        <Label className="mb-2 block">Default</Label>
        <Textarea size="default" placeholder="Default textarea (80px min-height)" />
      </div>
    </div>
  ),
};

// States
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-[320px]">
      <div>
        <Label className="mb-2 block">Default</Label>
        <Textarea placeholder="Default state" />
      </div>
      <div>
        <Label className="mb-2 block text-[var(--destructive)]">Error</Label>
        <Textarea variant="error" placeholder="Error state" />
      </div>
      <div>
        <Label className="mb-2 block opacity-50">Disabled</Label>
        <Textarea disabled placeholder="Disabled state" />
      </div>
    </div>
  ),
};

// With Label and Helper Text
export const WithLabelAndHelper: Story = {
  render: () => (
    <div className="w-[320px] space-y-2">
      <Label htmlFor="bio">Bio</Label>
      <Textarea
        id="bio"
        placeholder="Tell us a little bit about yourself"
      />
      <p className="text-sm text-[var(--muted-foreground)]">
        You can write up to 500 characters.
      </p>
    </div>
  ),
};

// With Character Count
export const WithCharacterCount: Story = {
  render: () => (
    <div className="w-[320px] space-y-2">
      <Label htmlFor="message">Message</Label>
      <Textarea
        id="message"
        placeholder="Write your message..."
        maxLength={200}
      />
      <div className="flex justify-end">
        <span className="text-sm text-[var(--muted-foreground)]">0/200</span>
      </div>
    </div>
  ),
};

// Error State Example
export const ErrorExample: Story = {
  render: () => (
    <div className="w-[320px] space-y-2">
      <Label htmlFor="error-textarea" className="text-[var(--destructive)]">
        Description *
      </Label>
      <Textarea
        id="error-textarea"
        variant="error"
        placeholder="Enter description"
      />
      <p className="text-sm text-[var(--destructive)]">
        Description is required.
      </p>
    </div>
  ),
};

// Resizable
export const Resizable: Story = {
  render: () => (
    <div className="w-[320px] space-y-2">
      <Label htmlFor="resizable">Resizable Textarea</Label>
      <Textarea
        id="resizable"
        placeholder="This textarea can be resized..."
        className="resize"
      />
      <p className="text-sm text-[var(--muted-foreground)]">
        Drag the corner to resize.
      </p>
    </div>
  ),
};
