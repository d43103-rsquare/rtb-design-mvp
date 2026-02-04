import type { Meta, StoryObj } from '@storybook/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  render: () => (
    <Tabs defaultValue="account" className="w-[400px]">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <div className="p-4 border border-[var(--border)] rounded-[var(--radius-md)] mt-2">
          <h4 className="font-medium mb-2">Account Settings</h4>
          <p className="text-sm text-[var(--muted-foreground)]">
            Make changes to your account here. Click save when you're done.
          </p>
        </div>
      </TabsContent>
      <TabsContent value="password">
        <div className="p-4 border border-[var(--border)] rounded-[var(--radius-md)] mt-2">
          <h4 className="font-medium mb-2">Password Settings</h4>
          <p className="text-sm text-[var(--muted-foreground)]">
            Change your password here. After saving, you'll be logged out.
          </p>
        </div>
      </TabsContent>
    </Tabs>
  ),
};

// Multiple Tabs
export const MultipleTabs: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="w-[500px]">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="reports">Reports</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="mt-4">
        <div className="p-4 border border-[var(--border)] rounded-[var(--radius-md)]">
          <h4 className="font-medium mb-2">Overview</h4>
          <p className="text-sm text-[var(--muted-foreground)]">
            A high-level view of your account activity.
          </p>
        </div>
      </TabsContent>
      <TabsContent value="analytics" className="mt-4">
        <div className="p-4 border border-[var(--border)] rounded-[var(--radius-md)]">
          <h4 className="font-medium mb-2">Analytics</h4>
          <p className="text-sm text-[var(--muted-foreground)]">
            Detailed analytics and metrics.
          </p>
        </div>
      </TabsContent>
      <TabsContent value="reports" className="mt-4">
        <div className="p-4 border border-[var(--border)] rounded-[var(--radius-md)]">
          <h4 className="font-medium mb-2">Reports</h4>
          <p className="text-sm text-[var(--muted-foreground)]">
            Generate and view reports.
          </p>
        </div>
      </TabsContent>
      <TabsContent value="notifications" className="mt-4">
        <div className="p-4 border border-[var(--border)] rounded-[var(--radius-md)]">
          <h4 className="font-medium mb-2">Notifications</h4>
          <p className="text-sm text-[var(--muted-foreground)]">
            Manage your notification preferences.
          </p>
        </div>
      </TabsContent>
    </Tabs>
  ),
};

// With Form Content
export const WithFormContent: Story = {
  render: () => (
    <Tabs defaultValue="account" className="w-[400px]">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <div className="p-4 border border-[var(--border)] rounded-[var(--radius-md)] mt-2 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" defaultValue="John Doe" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input id="username" defaultValue="@johndoe" />
          </div>
          <Button className="w-full">Save Changes</Button>
        </div>
      </TabsContent>
      <TabsContent value="password">
        <div className="p-4 border border-[var(--border)] rounded-[var(--radius-md)] mt-2 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="current">Current Password</Label>
            <Input id="current" type="password" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="new">New Password</Label>
            <Input id="new" type="password" />
          </div>
          <Button className="w-full">Change Password</Button>
        </div>
      </TabsContent>
    </Tabs>
  ),
};

// Disabled Tab
export const DisabledTab: Story = {
  render: () => (
    <Tabs defaultValue="active" className="w-[400px]">
      <TabsList>
        <TabsTrigger value="active">Active</TabsTrigger>
        <TabsTrigger value="pending">Pending</TabsTrigger>
        <TabsTrigger value="disabled" disabled>Disabled</TabsTrigger>
      </TabsList>
      <TabsContent value="active" className="mt-4">
        <div className="p-4 border border-[var(--border)] rounded-[var(--radius-md)]">
          <p className="text-sm text-[var(--muted-foreground)]">
            Active content is displayed here.
          </p>
        </div>
      </TabsContent>
      <TabsContent value="pending" className="mt-4">
        <div className="p-4 border border-[var(--border)] rounded-[var(--radius-md)]">
          <p className="text-sm text-[var(--muted-foreground)]">
            Pending content is displayed here.
          </p>
        </div>
      </TabsContent>
    </Tabs>
  ),
};

// Full Width
export const FullWidth: Story = {
  render: () => (
    <div className="w-[500px]">
      <Tabs defaultValue="tab1">
        <TabsList className="w-full">
          <TabsTrigger value="tab1" className="flex-1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2" className="flex-1">Tab 2</TabsTrigger>
          <TabsTrigger value="tab3" className="flex-1">Tab 3</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1" className="mt-4">
          <div className="p-4 border border-[var(--border)] rounded-[var(--radius-md)]">
            Content for Tab 1
          </div>
        </TabsContent>
        <TabsContent value="tab2" className="mt-4">
          <div className="p-4 border border-[var(--border)] rounded-[var(--radius-md)]">
            Content for Tab 2
          </div>
        </TabsContent>
        <TabsContent value="tab3" className="mt-4">
          <div className="p-4 border border-[var(--border)] rounded-[var(--radius-md)]">
            Content for Tab 3
          </div>
        </TabsContent>
      </Tabs>
    </div>
  ),
};

// Settings Example
export const SettingsExample: Story = {
  render: () => (
    <div className="w-[600px]">
      <h3 className="text-lg font-semibold mb-4">Settings</h3>
      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>
        <TabsContent value="general" className="mt-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="display-name">Display Name</Label>
            <Input id="display-name" defaultValue="John Doe" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="john@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Input id="bio" placeholder="Tell us about yourself" />
          </div>
          <Button>Save Changes</Button>
        </TabsContent>
        <TabsContent value="appearance" className="mt-4">
          <p className="text-sm text-[var(--muted-foreground)]">
            Customize the appearance of your dashboard.
          </p>
        </TabsContent>
        <TabsContent value="notifications" className="mt-4">
          <p className="text-sm text-[var(--muted-foreground)]">
            Configure your notification preferences.
          </p>
        </TabsContent>
        <TabsContent value="security" className="mt-4">
          <p className="text-sm text-[var(--muted-foreground)]">
            Manage your security settings.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  ),
};
