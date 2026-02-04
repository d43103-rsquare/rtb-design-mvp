import type { Meta, StoryObj } from '@storybook/react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Settings from '@mui/icons-material/Settings';
import HelpOutline from '@mui/icons-material/HelpOutline';
import CalendarToday from '@mui/icons-material/CalendarToday';

const meta = {
  title: 'Components/Popover',
  component: Popover,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open Popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Dimensions</h4>
            <p className="text-sm text-[var(--muted-foreground)]">
              Set the dimensions for the layer.
            </p>
          </div>
          <div className="grid gap-2">
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="width">Width</Label>
              <Input id="width" defaultValue="100%" className="col-span-2 h-8" />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="height">Height</Label>
              <Input id="height" defaultValue="25px" className="col-span-2 h-8" />
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  ),
};

// With Icon Trigger
export const WithIconTrigger: Story = {
  render: () => (
    <div className="flex gap-4">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon">
            <Settings className="h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-56">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Settings</h4>
            <p className="text-sm text-[var(--muted-foreground)]">
              Configure your preferences.
            </p>
          </div>
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon">
            <HelpOutline className="h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-56">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Help</h4>
            <p className="text-sm text-[var(--muted-foreground)]">
              Need assistance? Contact support.
            </p>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  ),
};

// Positions
export const Positions: Story = {
  render: () => (
    <div className="flex items-center justify-center gap-4 p-20">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">Top</Button>
        </PopoverTrigger>
        <PopoverContent side="top" className="w-40">
          <p className="text-sm">This popover appears on top.</p>
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">Bottom</Button>
        </PopoverTrigger>
        <PopoverContent side="bottom" className="w-40">
          <p className="text-sm">This popover appears on bottom.</p>
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">Left</Button>
        </PopoverTrigger>
        <PopoverContent side="left" className="w-40">
          <p className="text-sm">This popover appears on left.</p>
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">Right</Button>
        </PopoverTrigger>
        <PopoverContent side="right" className="w-40">
          <p className="text-sm">This popover appears on right.</p>
        </PopoverContent>
      </Popover>
    </div>
  ),
};

// User Profile Example
export const UserProfileExample: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="gap-2">
          <div className="h-6 w-6 rounded-full bg-[var(--primary)] text-white flex items-center justify-center text-xs font-medium">
            JD
          </div>
          John Doe
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="flex gap-4">
          <div className="h-12 w-12 rounded-full bg-[var(--primary)] text-white flex items-center justify-center font-medium">
            JD
          </div>
          <div className="space-y-1">
            <h4 className="font-medium">John Doe</h4>
            <p className="text-sm text-[var(--muted-foreground)]">john@example.com</p>
            <p className="text-xs text-[var(--muted-foreground)]">Product Designer</p>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-[var(--border)]">
          <Button variant="outline" className="w-full" size="sm">
            View Profile
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  ),
};

// Date Selection Example
export const DateSelectionExample: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-[240px] justify-start gap-2">
          <CalendarToday className="h-4 w-4" />
          <span>Pick a date</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <div className="p-4">
          <div className="text-center mb-4">
            <h4 className="font-medium">January 2025</h4>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-sm">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
              <div key={i} className="p-2 text-[var(--muted-foreground)]">
                {day}
              </div>
            ))}
            {Array.from({ length: 31 }, (_, i) => (
              <button
                key={i}
                className="p-2 rounded-[var(--radius-sm)] hover:bg-[var(--muted)] focus:bg-[var(--primary)] focus:text-white"
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  ),
};

// Filter Example
export const FilterExample: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">
          Filters
          <span className="ml-2 rounded-full bg-[var(--primary)] text-white text-xs px-2 py-0.5">
            2
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-4">
          <h4 className="font-medium">Filter Options</h4>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Input id="status" placeholder="Filter by status" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Input id="category" placeholder="Filter by category" />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm">Clear</Button>
            <Button size="sm">Apply</Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  ),
};
