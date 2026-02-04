import type { Meta, StoryObj } from '@storybook/react';
import {
  SidePanel,
  SidePanelClose,
  SidePanelContent,
  SidePanelDescription,
  SidePanelFooter,
  SidePanelHeader,
  SidePanelTitle,
  SidePanelTrigger,
} from '@/components/ui/side-panel';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const meta = {
  title: 'Components/SidePanel',
  component: SidePanel,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SidePanel>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default (Right)
export const Default: Story = {
  render: () => (
    <SidePanel>
      <SidePanelTrigger asChild>
        <Button variant="outline">Open Side Panel</Button>
      </SidePanelTrigger>
      <SidePanelContent>
        <SidePanelHeader>
          <SidePanelTitle>Side Panel</SidePanelTitle>
          <SidePanelDescription>
            This is a side panel that slides in from the right.
          </SidePanelDescription>
        </SidePanelHeader>
        <div className="py-4">
          <p className="text-sm text-[var(--muted-foreground)]">
            Add your content here. The side panel is perfect for secondary actions,
            detailed views, or forms that don't require a full page.
          </p>
        </div>
      </SidePanelContent>
    </SidePanel>
  ),
};

// Left Side
export const LeftSide: Story = {
  render: () => (
    <SidePanel>
      <SidePanelTrigger asChild>
        <Button variant="outline">Open Left Panel</Button>
      </SidePanelTrigger>
      <SidePanelContent side="left">
        <SidePanelHeader>
          <SidePanelTitle>Left Side Panel</SidePanelTitle>
          <SidePanelDescription>
            This panel slides in from the left side.
          </SidePanelDescription>
        </SidePanelHeader>
        <div className="py-4">
          <p className="text-sm text-[var(--muted-foreground)]">
            Left side panels are often used for navigation or filtering.
          </p>
        </div>
      </SidePanelContent>
    </SidePanel>
  ),
};

// Top Side
export const TopSide: Story = {
  render: () => (
    <SidePanel>
      <SidePanelTrigger asChild>
        <Button variant="outline">Open Top Panel</Button>
      </SidePanelTrigger>
      <SidePanelContent side="top">
        <SidePanelHeader>
          <SidePanelTitle>Top Panel</SidePanelTitle>
          <SidePanelDescription>
            This panel slides in from the top.
          </SidePanelDescription>
        </SidePanelHeader>
      </SidePanelContent>
    </SidePanel>
  ),
};

// Bottom Side
export const BottomSide: Story = {
  render: () => (
    <SidePanel>
      <SidePanelTrigger asChild>
        <Button variant="outline">Open Bottom Panel</Button>
      </SidePanelTrigger>
      <SidePanelContent side="bottom">
        <SidePanelHeader>
          <SidePanelTitle>Bottom Panel</SidePanelTitle>
          <SidePanelDescription>
            This panel slides in from the bottom.
          </SidePanelDescription>
        </SidePanelHeader>
      </SidePanelContent>
    </SidePanel>
  ),
};

// With Form
export const WithForm: Story = {
  render: () => (
    <SidePanel>
      <SidePanelTrigger asChild>
        <Button>Create New Item</Button>
      </SidePanelTrigger>
      <SidePanelContent>
        <SidePanelHeader>
          <SidePanelTitle>Create New Item</SidePanelTitle>
          <SidePanelDescription>
            Fill in the details below to create a new item.
          </SidePanelDescription>
        </SidePanelHeader>
        <div className="py-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" placeholder="Enter item name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" placeholder="Enter description" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Input id="category" placeholder="Enter category" />
          </div>
        </div>
        <SidePanelFooter>
          <SidePanelClose asChild>
            <Button variant="outline">Cancel</Button>
          </SidePanelClose>
          <Button>Create</Button>
        </SidePanelFooter>
      </SidePanelContent>
    </SidePanel>
  ),
};

// User Details Example
export const UserDetailsExample: Story = {
  render: () => (
    <SidePanel>
      <SidePanelTrigger asChild>
        <Button variant="outline">View User Details</Button>
      </SidePanelTrigger>
      <SidePanelContent className="sm:max-w-md">
        <SidePanelHeader>
          <SidePanelTitle>User Details</SidePanelTitle>
          <SidePanelDescription>
            View and edit user information.
          </SidePanelDescription>
        </SidePanelHeader>
        <div className="py-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-16 w-16 rounded-full bg-[var(--primary)] text-white flex items-center justify-center text-xl font-semibold">
              JD
            </div>
            <div>
              <h4 className="font-medium">John Doe</h4>
              <p className="text-sm text-[var(--muted-foreground)]">john@example.com</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs text-[var(--muted-foreground)]">Role</Label>
                <p className="text-sm font-medium">Administrator</p>
              </div>
              <div>
                <Label className="text-xs text-[var(--muted-foreground)]">Status</Label>
                <p className="text-sm font-medium text-[var(--success)]">Active</p>
              </div>
            </div>
            <div>
              <Label className="text-xs text-[var(--muted-foreground)]">Department</Label>
              <p className="text-sm font-medium">Engineering</p>
            </div>
            <div>
              <Label className="text-xs text-[var(--muted-foreground)]">Joined</Label>
              <p className="text-sm font-medium">January 15, 2024</p>
            </div>
          </div>
        </div>
        <SidePanelFooter>
          <Button variant="outline" className="w-full">Edit Profile</Button>
        </SidePanelFooter>
      </SidePanelContent>
    </SidePanel>
  ),
};

// Filter Panel Example
export const FilterPanelExample: Story = {
  render: () => (
    <SidePanel>
      <SidePanelTrigger asChild>
        <Button variant="outline">Filters</Button>
      </SidePanelTrigger>
      <SidePanelContent side="left">
        <SidePanelHeader>
          <SidePanelTitle>Filters</SidePanelTitle>
          <SidePanelDescription>
            Refine your search results.
          </SidePanelDescription>
        </SidePanelHeader>
        <div className="py-6 space-y-6">
          <div className="space-y-2">
            <Label>Date Range</Label>
            <div className="flex gap-2">
              <Input type="date" className="flex-1" />
              <Input type="date" className="flex-1" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Status</Label>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span className="text-sm">Active</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span className="text-sm">Pending</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Completed</span>
              </label>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="search">Search</Label>
            <Input id="search" placeholder="Search..." />
          </div>
        </div>
        <SidePanelFooter>
          <Button variant="ghost" className="flex-1">Clear All</Button>
          <Button className="flex-1">Apply Filters</Button>
        </SidePanelFooter>
      </SidePanelContent>
    </SidePanel>
  ),
};
