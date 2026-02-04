import type { Meta, StoryObj } from '@storybook/react';
import { SectionMessage } from '@/components/ui/section-message';

const meta = {
  title: 'Components/SectionMessage',
  component: SectionMessage,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'info', 'success', 'warning', 'error'],
      description: 'SectionMessage 변형',
    },
    title: {
      control: 'text',
      description: '제목',
    },
    dismissible: {
      control: 'boolean',
      description: '닫기 버튼 표시',
    },
  },
} satisfies Meta<typeof SectionMessage>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  args: {
    title: 'Default Message',
    children: 'This is a default section message with some information.',
  },
  render: (args) => (
    <div className="w-[400px]">
      <SectionMessage {...args} />
    </div>
  ),
};

// All Variants
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[400px]">
      <SectionMessage variant="default" title="Default">
        This is a default message.
      </SectionMessage>

      <SectionMessage variant="info" title="Information">
        This is an informational message to let you know about something.
      </SectionMessage>

      <SectionMessage variant="success" title="Success">
        Your action was completed successfully.
      </SectionMessage>

      <SectionMessage variant="warning" title="Warning">
        Please be aware of potential issues.
      </SectionMessage>

      <SectionMessage variant="error" title="Error">
        Something went wrong. Please try again.
      </SectionMessage>
    </div>
  ),
};

// Without Title
export const WithoutTitle: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[400px]">
      <SectionMessage variant="info">
        This is an info message without a title.
      </SectionMessage>

      <SectionMessage variant="success">
        This is a success message without a title.
      </SectionMessage>

      <SectionMessage variant="warning">
        This is a warning message without a title.
      </SectionMessage>
    </div>
  ),
};

// Dismissible
export const Dismissible: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[400px]">
      <SectionMessage
        variant="info"
        title="Dismissible Info"
        dismissible
        onDismiss={() => console.log('Dismissed!')}
      >
        You can dismiss this message by clicking the X button.
      </SectionMessage>

      <SectionMessage
        variant="warning"
        title="Dismissible Warning"
        dismissible
        onDismiss={() => console.log('Dismissed!')}
      >
        This warning can be dismissed.
      </SectionMessage>
    </div>
  ),
};

// Long Content
export const LongContent: Story = {
  render: () => (
    <div className="w-[500px]">
      <SectionMessage variant="info" title="Important Update">
        <p className="mb-2">
          We've made some changes to our privacy policy that you should be aware of.
          Please take a moment to review the updated terms.
        </p>
        <p>
          The changes primarily affect how we collect and process your data. If you have any
          questions, please contact our support team.
        </p>
      </SectionMessage>
    </div>
  ),
};

// In Context Example
export const InContextExample: Story = {
  render: () => (
    <div className="w-[500px] space-y-4">
      <h3 className="text-lg font-semibold">Account Settings</h3>

      <SectionMessage variant="warning" title="Verification Required">
        Please verify your email address to access all features.
      </SectionMessage>

      <div className="p-4 border border-[var(--border)] rounded-[var(--radius-md)]">
        <p className="text-sm text-[var(--muted-foreground)]">
          This is where the main content would go...
        </p>
      </div>

      <SectionMessage variant="success" title="Changes Saved" dismissible>
        Your settings have been updated successfully.
      </SectionMessage>
    </div>
  ),
};

// Form Validation Example
export const FormValidationExample: Story = {
  render: () => (
    <div className="w-[400px] space-y-4">
      <SectionMessage variant="error" title="Form Errors">
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>Email address is required</li>
          <li>Password must be at least 8 characters</li>
          <li>Please accept the terms and conditions</li>
        </ul>
      </SectionMessage>
    </div>
  ),
};
