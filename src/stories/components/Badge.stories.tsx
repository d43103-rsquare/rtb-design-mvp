import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '@/components/ui/badge';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'success', 'warning', 'info', 'outline'],
      description: 'Badge 스타일',
    },
    color: {
      control: 'select',
      options: ['purple', 'green', 'gray', 'red', 'blue', 'yellow', 'teal', 'white'],
      description: 'Badge 색상',
    },
    size: {
      control: 'select',
      options: ['lg', 'default', 'sm'],
      description: 'Badge 크기',
    },
    shape: {
      control: 'select',
      options: ['circle', 'square'],
      description: 'Badge 모양',
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  args: {
    children: 'Badge',
  },
};

// Semantic Variants
export const SemanticVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};

// Color Variants
export const ColorVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge color="purple">Purple</Badge>
      <Badge color="green">Green</Badge>
      <Badge color="gray">Gray</Badge>
      <Badge color="red">Red</Badge>
      <Badge color="blue">Blue</Badge>
      <Badge color="yellow">Yellow</Badge>
      <Badge color="teal">Teal</Badge>
      <Badge color="white">White</Badge>
    </div>
  ),
};

// All Sizes
export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Badge size="lg">Large</Badge>
      <Badge size="default">Default</Badge>
      <Badge size="sm">Small</Badge>
    </div>
  ),
};

// Shapes
export const Shapes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Badge shape="circle">Circle (Pill)</Badge>
        <Badge shape="circle" color="green">Green Pill</Badge>
        <Badge shape="circle" variant="destructive">Destructive Pill</Badge>
      </div>
      <div className="flex items-center gap-2">
        <Badge shape="square">Square</Badge>
        <Badge shape="square" color="blue">Blue Square</Badge>
        <Badge shape="square" variant="success">Success Square</Badge>
      </div>
    </div>
  ),
};

// With Dot
export const WithDot: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge dot>With Dot</Badge>
      <Badge dot variant="success">Online</Badge>
      <Badge dot variant="destructive">Offline</Badge>
      <Badge dot variant="warning">Away</Badge>
      <Badge dot color="blue">Active</Badge>
    </div>
  ),
};

// With Close Button
export const WithCloseButton: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge closable onClose={() => console.log('Closed!')}>
        Closable
      </Badge>
      <Badge closable color="green" onClose={() => console.log('Closed!')}>
        Green
      </Badge>
      <Badge closable color="blue" onClose={() => console.log('Closed!')}>
        Blue
      </Badge>
      <Badge closable variant="destructive" onClose={() => console.log('Closed!')}>
        Remove
      </Badge>
    </div>
  ),
};

// Status Badges
export const StatusBadges: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Badge dot variant="success">Active</Badge>
        <Badge dot color="green">Online</Badge>
        <Badge dot color="yellow">Away</Badge>
        <Badge dot variant="destructive">Offline</Badge>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant="info">New</Badge>
        <Badge variant="warning">Pending</Badge>
        <Badge variant="success">Approved</Badge>
        <Badge variant="destructive">Rejected</Badge>
      </div>
    </div>
  ),
};

// Tags Example
export const TagsExample: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 max-w-[320px]">
      <Badge closable color="purple">React</Badge>
      <Badge closable color="blue">TypeScript</Badge>
      <Badge closable color="teal">Tailwind</Badge>
      <Badge closable color="green">Node.js</Badge>
      <Badge closable color="yellow">JavaScript</Badge>
      <Badge closable color="red">Next.js</Badge>
    </div>
  ),
};

// Number Badges
export const NumberBadges: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <div className="relative">
        <span className="text-lg">Messages</span>
        <Badge className="absolute -top-2 -right-6" size="sm" variant="destructive">3</Badge>
      </div>
      <div className="relative">
        <span className="text-lg">Notifications</span>
        <Badge className="absolute -top-2 -right-6" size="sm" color="blue">12</Badge>
      </div>
      <div className="relative">
        <span className="text-lg">Updates</span>
        <Badge className="absolute -top-2 -right-6" size="sm" variant="success">99+</Badge>
      </div>
    </div>
  ),
};
