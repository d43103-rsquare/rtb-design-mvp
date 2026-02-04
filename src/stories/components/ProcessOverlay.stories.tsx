import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { ProcessOverlay } from '@/components/ui/process-overlay';
import { Button } from '@/components/ui/button';

const meta = {
  title: 'Components/ProcessOverlay',
  component: ProcessOverlay,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProcessOverlay>;

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive Demo
export const Default: Story = {
  render: () => {
    const [isVisible, setIsVisible] = React.useState(false);

    React.useEffect(() => {
      if (isVisible) {
        const timer = setTimeout(() => setIsVisible(false), 3000);
        return () => clearTimeout(timer);
      }
    }, [isVisible]);

    return (
      <div>
        <Button onClick={() => setIsVisible(true)}>
          Show Loading (3s)
        </Button>
        <ProcessOverlay isVisible={isVisible} />
      </div>
    );
  },
};

// With Message
export const WithMessage: Story = {
  render: () => {
    const [isVisible, setIsVisible] = React.useState(false);

    React.useEffect(() => {
      if (isVisible) {
        const timer = setTimeout(() => setIsVisible(false), 3000);
        return () => clearTimeout(timer);
      }
    }, [isVisible]);

    return (
      <div>
        <Button onClick={() => setIsVisible(true)}>
          Show with Message (3s)
        </Button>
        <ProcessOverlay
          isVisible={isVisible}
          message="Processing your request..."
        />
      </div>
    );
  },
};

// Different Messages
export const DifferentMessages: Story = {
  render: () => {
    const [isVisible, setIsVisible] = React.useState(false);
    const [message, setMessage] = React.useState('');

    const showOverlay = (msg: string) => {
      setMessage(msg);
      setIsVisible(true);
      setTimeout(() => setIsVisible(false), 2000);
    };

    return (
      <div className="flex flex-col gap-2">
        <Button onClick={() => showOverlay('Loading...')}>
          Loading
        </Button>
        <Button onClick={() => showOverlay('Saving changes...')}>
          Saving
        </Button>
        <Button onClick={() => showOverlay('Uploading files...')}>
          Uploading
        </Button>
        <Button onClick={() => showOverlay('Please wait...')}>
          Please Wait
        </Button>
        <ProcessOverlay isVisible={isVisible} message={message} />
      </div>
    );
  },
};

// Always Visible (for visual testing)
export const AlwaysVisible: Story = {
  args: {
    isVisible: true,
    message: 'Loading data...',
  },
  parameters: {
    layout: 'fullscreen',
  },
};

// Without Message (Spinner Only)
export const SpinnerOnly: Story = {
  args: {
    isVisible: true,
  },
  parameters: {
    layout: 'fullscreen',
  },
};
