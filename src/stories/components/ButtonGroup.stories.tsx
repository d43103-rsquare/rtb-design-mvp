import type { Meta, StoryObj } from '@storybook/react';
import { ButtonGroup } from '@/components/ui/button-group';
import { Button } from '@/components/ui/button';

const meta = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

// Horizontal (Default)
export const Horizontal: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="outline">Left</Button>
      <Button variant="outline">Center</Button>
      <Button variant="outline">Right</Button>
    </ButtonGroup>
  ),
};

// Vertical
export const Vertical: Story = {
  render: () => (
    <ButtonGroup orientation="vertical">
      <Button variant="outline">Top</Button>
      <Button variant="outline">Middle</Button>
      <Button variant="outline">Bottom</Button>
    </ButtonGroup>
  ),
};

// With Primary Buttons
export const PrimaryButtons: Story = {
  render: () => (
    <ButtonGroup>
      <Button>Option 1</Button>
      <Button>Option 2</Button>
      <Button>Option 3</Button>
    </ButtonGroup>
  ),
};

// Mixed Variants
export const MixedVariants: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="outline">Cancel</Button>
      <Button variant="destructive">Delete</Button>
    </ButtonGroup>
  ),
};

// Different Sizes
export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div>
        <p className="mb-2 text-sm text-gray-500">Small</p>
        <ButtonGroup>
          <Button size="sm" variant="outline">A</Button>
          <Button size="sm" variant="outline">B</Button>
          <Button size="sm" variant="outline">C</Button>
        </ButtonGroup>
      </div>
      <div>
        <p className="mb-2 text-sm text-gray-500">Default</p>
        <ButtonGroup>
          <Button variant="outline">A</Button>
          <Button variant="outline">B</Button>
          <Button variant="outline">C</Button>
        </ButtonGroup>
      </div>
      <div>
        <p className="mb-2 text-sm text-gray-500">Large</p>
        <ButtonGroup>
          <Button size="lg" variant="outline">A</Button>
          <Button size="lg" variant="outline">B</Button>
          <Button size="lg" variant="outline">C</Button>
        </ButtonGroup>
      </div>
    </div>
  ),
};

// Pagination Example
export const PaginationExample: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="outline" size="sm">Prev</Button>
      <Button variant="outline" size="sm">1</Button>
      <Button size="sm">2</Button>
      <Button variant="outline" size="sm">3</Button>
      <Button variant="outline" size="sm">Next</Button>
    </ButtonGroup>
  ),
};
