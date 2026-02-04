import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Blanket } from '@/components/ui/blanket';
import { Button } from '@/components/ui/button';

const meta = {
  title: 'Components/Blanket',
  component: Blanket,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Blanket>;

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive Demo
export const Default: Story = {
  render: () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <div>
        <Button onClick={() => setIsOpen(true)}>Open Blanket</Button>
        <Blanket isOpen={isOpen} onClose={() => setIsOpen(false)} />
      </div>
    );
  },
};

// With Content
export const WithContent: Story = {
  render: () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <div>
        <Button onClick={() => setIsOpen(true)}>Open Blanket with Content</Button>
        <Blanket isOpen={isOpen} onClose={() => setIsOpen(false)}>
          <div
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-4 text-lg font-semibold">Modal Content</h2>
            <p className="mb-4 text-sm text-gray-600">
              Click outside to close the blanket.
            </p>
            <Button onClick={() => setIsOpen(false)}>Close</Button>
          </div>
        </Blanket>
      </div>
    );
  },
};

// Always Open (for visual testing)
export const AlwaysOpen: Story = {
  args: {
    isOpen: true,
  },
  parameters: {
    layout: 'fullscreen',
  },
};
