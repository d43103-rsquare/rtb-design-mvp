import type { Meta, StoryObj } from '@storybook/react';
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '@/components/ui/toast';

const meta = {
  title: 'Components/Toast',
  component: Toast,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'success', 'warning', 'info'],
      description: 'Toast 스타일 변형',
    },
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  render: () => (
    <div className="w-[400px]">
      <Toast className="relative" open>
        <div className="grid gap-1">
          <ToastTitle>Notification</ToastTitle>
          <ToastDescription>This is a default toast message.</ToastDescription>
        </div>
        <ToastClose />
      </Toast>
    </div>
  ),
};

// All Variants
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[400px]">
      <Toast className="relative" open variant="default">
        <div className="grid gap-1">
          <ToastTitle>Default</ToastTitle>
          <ToastDescription>This is a default toast message.</ToastDescription>
        </div>
        <ToastClose />
      </Toast>

      <Toast className="relative" open variant="success">
        <div className="grid gap-1">
          <ToastTitle>Success</ToastTitle>
          <ToastDescription>Your changes have been saved successfully.</ToastDescription>
        </div>
        <ToastClose />
      </Toast>

      <Toast className="relative" open variant="warning">
        <div className="grid gap-1">
          <ToastTitle>Warning</ToastTitle>
          <ToastDescription>Please review your information before continuing.</ToastDescription>
        </div>
        <ToastClose />
      </Toast>

      <Toast className="relative" open variant="info">
        <div className="grid gap-1">
          <ToastTitle>Info</ToastTitle>
          <ToastDescription>New features are available. Check them out!</ToastDescription>
        </div>
        <ToastClose />
      </Toast>

      <Toast className="relative" open variant="destructive">
        <div className="grid gap-1">
          <ToastTitle>Error</ToastTitle>
          <ToastDescription>Something went wrong. Please try again.</ToastDescription>
        </div>
        <ToastClose />
      </Toast>
    </div>
  ),
};

// With Action
export const WithAction: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[400px]">
      <Toast className="relative" open>
        <div className="grid gap-1">
          <ToastTitle>Meeting Scheduled</ToastTitle>
          <ToastDescription>Your meeting is scheduled for 3:00 PM.</ToastDescription>
        </div>
        <ToastAction altText="View Calendar">View</ToastAction>
        <ToastClose />
      </Toast>

      <Toast className="relative" open variant="destructive">
        <div className="grid gap-1">
          <ToastTitle>Message Deleted</ToastTitle>
          <ToastDescription>The message has been permanently deleted.</ToastDescription>
        </div>
        <ToastAction altText="Undo">Undo</ToastAction>
        <ToastClose />
      </Toast>
    </div>
  ),
};

// Title Only
export const TitleOnly: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[400px]">
      <Toast className="relative" open>
        <ToastTitle>File uploaded successfully</ToastTitle>
        <ToastClose />
      </Toast>

      <Toast className="relative" open variant="success">
        <ToastTitle>Settings saved</ToastTitle>
        <ToastClose />
      </Toast>

      <Toast className="relative" open variant="destructive">
        <ToastTitle>Connection lost</ToastTitle>
        <ToastClose />
      </Toast>
    </div>
  ),
};

// Long Content
export const LongContent: Story = {
  render: () => (
    <div className="w-[400px]">
      <Toast className="relative" open>
        <div className="grid gap-1">
          <ToastTitle>Export Complete</ToastTitle>
          <ToastDescription>
            Your data export has been completed. The file contains 1,234 records and is available for download.
            The download link will expire in 24 hours.
          </ToastDescription>
        </div>
        <ToastAction altText="Download">Download</ToastAction>
        <ToastClose />
      </Toast>
    </div>
  ),
};

// Usage Examples
export const UsageExamples: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[400px]">
      <p className="text-sm text-[var(--muted-foreground)] mb-2">Common use cases:</p>

      <Toast className="relative" open variant="success">
        <div className="grid gap-1">
          <ToastTitle>Profile Updated</ToastTitle>
          <ToastDescription>Your profile information has been saved.</ToastDescription>
        </div>
        <ToastClose />
      </Toast>

      <Toast className="relative" open variant="info">
        <div className="grid gap-1">
          <ToastTitle>New Version Available</ToastTitle>
          <ToastDescription>A new version of the app is available.</ToastDescription>
        </div>
        <ToastAction altText="Update">Update Now</ToastAction>
        <ToastClose />
      </Toast>

      <Toast className="relative" open variant="warning">
        <div className="grid gap-1">
          <ToastTitle>Session Expiring</ToastTitle>
          <ToastDescription>Your session will expire in 5 minutes.</ToastDescription>
        </div>
        <ToastAction altText="Extend">Extend</ToastAction>
        <ToastClose />
      </Toast>

      <Toast className="relative" open variant="destructive">
        <div className="grid gap-1">
          <ToastTitle>Payment Failed</ToastTitle>
          <ToastDescription>We couldn't process your payment. Please try again.</ToastDescription>
        </div>
        <ToastAction altText="Retry">Retry</ToastAction>
        <ToastClose />
      </Toast>
    </div>
  ),
};
