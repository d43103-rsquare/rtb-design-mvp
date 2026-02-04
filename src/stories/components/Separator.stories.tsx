import type { Meta, StoryObj } from '@storybook/react';
import { Separator } from '@/components/ui/separator';

const meta = {
  title: 'Components/Separator',
  component: Separator,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'Separator 방향',
    },
  },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

// Horizontal (Default)
export const Horizontal: Story = {
  render: () => (
    <div className="w-[300px]">
      <div className="space-y-1">
        <h4 className="text-sm font-medium leading-none">Radix Primitives</h4>
        <p className="text-sm text-[var(--muted-foreground)]">
          An open-source UI component library.
        </p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center space-x-4 text-sm">
        <div>Blog</div>
        <Separator orientation="vertical" />
        <div>Docs</div>
        <Separator orientation="vertical" />
        <div>Source</div>
      </div>
    </div>
  ),
};

// Vertical
export const Vertical: Story = {
  render: () => (
    <div className="flex h-[100px] items-center space-x-4">
      <div className="text-sm">Item 1</div>
      <Separator orientation="vertical" />
      <div className="text-sm">Item 2</div>
      <Separator orientation="vertical" />
      <div className="text-sm">Item 3</div>
    </div>
  ),
};

// In Navigation
export const InNavigation: Story = {
  render: () => (
    <nav className="flex items-center space-x-4 text-sm">
      <a href="#" className="font-medium text-[var(--foreground)] hover:text-[var(--primary)]">
        Home
      </a>
      <Separator orientation="vertical" className="h-4" />
      <a href="#" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
        Products
      </a>
      <Separator orientation="vertical" className="h-4" />
      <a href="#" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
        About
      </a>
      <Separator orientation="vertical" className="h-4" />
      <a href="#" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
        Contact
      </a>
    </nav>
  ),
};

// In Card
export const InCard: Story = {
  render: () => (
    <div className="w-[350px] border border-[var(--border)] rounded-[var(--radius-lg)] p-6">
      <div className="flex items-center gap-4">
        <div className="h-10 w-10 rounded-full bg-[var(--primary)] text-white flex items-center justify-center font-medium">
          JD
        </div>
        <div>
          <h4 className="font-medium">John Doe</h4>
          <p className="text-sm text-[var(--muted-foreground)]">john@example.com</p>
        </div>
      </div>
      <Separator className="my-4" />
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-[var(--muted-foreground)]">Role</span>
          <span>Administrator</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-[var(--muted-foreground)]">Status</span>
          <span className="text-[var(--success)]">Active</span>
        </div>
      </div>
      <Separator className="my-4" />
      <div className="flex gap-2">
        <button className="flex-1 px-4 py-2 text-sm border border-[var(--border)] rounded-[var(--radius-md)] hover:bg-[var(--muted)]">
          Edit
        </button>
        <button className="flex-1 px-4 py-2 text-sm bg-[var(--primary)] text-white rounded-[var(--radius-md)] hover:bg-[var(--primary)]/90">
          View
        </button>
      </div>
    </div>
  ),
};

// In List
export const InList: Story = {
  render: () => (
    <div className="w-[300px]">
      {['Dashboard', 'Projects', 'Team', 'Settings'].map((item, index, arr) => (
        <div key={item}>
          <div className="py-3 px-4 hover:bg-[var(--muted)] rounded-[var(--radius-md)] cursor-pointer">
            <span className="text-sm font-medium">{item}</span>
          </div>
          {index < arr.length - 1 && <Separator />}
        </div>
      ))}
    </div>
  ),
};

// With Label
export const WithLabel: Story = {
  render: () => (
    <div className="w-[400px] space-y-4">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <Separator />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-[var(--background)] px-2 text-[var(--muted-foreground)]">
            Or continue with
          </span>
        </div>
      </div>
      <div className="flex gap-2">
        <button className="flex-1 px-4 py-2 text-sm border border-[var(--border)] rounded-[var(--radius-md)] hover:bg-[var(--muted)]">
          Google
        </button>
        <button className="flex-1 px-4 py-2 text-sm border border-[var(--border)] rounded-[var(--radius-md)] hover:bg-[var(--muted)]">
          GitHub
        </button>
      </div>
    </div>
  ),
};

// Spacing Variations
export const SpacingVariations: Story = {
  render: () => (
    <div className="w-[300px] space-y-8">
      <div>
        <p className="text-sm font-medium mb-2">Small spacing (my-2)</p>
        <div className="p-4 bg-[var(--muted)] rounded-[var(--radius-md)]">
          <p className="text-sm">Content above</p>
          <Separator className="my-2" />
          <p className="text-sm">Content below</p>
        </div>
      </div>
      <div>
        <p className="text-sm font-medium mb-2">Medium spacing (my-4)</p>
        <div className="p-4 bg-[var(--muted)] rounded-[var(--radius-md)]">
          <p className="text-sm">Content above</p>
          <Separator className="my-4" />
          <p className="text-sm">Content below</p>
        </div>
      </div>
      <div>
        <p className="text-sm font-medium mb-2">Large spacing (my-6)</p>
        <div className="p-4 bg-[var(--muted)] rounded-[var(--radius-md)]">
          <p className="text-sm">Content above</p>
          <Separator className="my-6" />
          <p className="text-sm">Content below</p>
        </div>
      </div>
    </div>
  ),
};
