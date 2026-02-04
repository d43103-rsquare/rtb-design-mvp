import type { Meta, StoryObj } from '@storybook/react';
import { Combobox } from '@/components/ui/combobox';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Components/Combobox',
  component: Combobox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'blueberry', label: 'Blueberry' },
  { value: 'grapes', label: 'Grapes' },
  { value: 'pineapple', label: 'Pineapple' },
  { value: 'orange', label: 'Orange' },
  { value: 'mango', label: 'Mango' },
  { value: 'watermelon', label: 'Watermelon' },
];

// Default
export const Default: Story = {
  args: {
    options: fruits,
    placeholder: 'Select a fruit...',
    searchPlaceholder: 'Search fruits...',
    className: 'w-[280px]',
  },
};

// All Sizes
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div>
        <Label className="mb-2 block">Large</Label>
        <Combobox
          options={fruits}
          placeholder="Large combobox"
          size="lg"
          className="w-[280px]"
        />
      </div>
      <div>
        <Label className="mb-2 block">Default</Label>
        <Combobox
          options={fruits}
          placeholder="Default combobox"
          size="default"
          className="w-[280px]"
        />
      </div>
      <div>
        <Label className="mb-2 block">Small</Label>
        <Combobox
          options={fruits}
          placeholder="Small combobox"
          size="sm"
          className="w-[280px]"
        />
      </div>
    </div>
  ),
};

// States
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div>
        <Label className="mb-2 block">Default</Label>
        <Combobox
          options={fruits}
          placeholder="Default state"
          className="w-[280px]"
        />
      </div>
      <div>
        <Label className="mb-2 block">Error</Label>
        <Combobox
          options={fruits}
          placeholder="Error state"
          error
          className="w-[280px]"
        />
      </div>
      <div>
        <Label className="mb-2 block">Disabled</Label>
        <Combobox
          options={fruits}
          placeholder="Disabled state"
          disabled
          className="w-[280px]"
        />
      </div>
    </div>
  ),
};

// With Disabled Items
export const WithDisabledItems: Story = {
  render: () => (
    <Combobox
      options={[
        { value: 'option1', label: 'Available Option 1' },
        { value: 'option2', label: 'Disabled Option', disabled: true },
        { value: 'option3', label: 'Available Option 3' },
        { value: 'option4', label: 'Another Disabled', disabled: true },
        { value: 'option5', label: 'Available Option 5' },
      ]}
      placeholder="Select an option"
      className="w-[280px]"
    />
  ),
};

// Controlled
export const Controlled: Story = {
  render: () => {
    const [value, setValue] = React.useState('apple');
    return (
      <div className="flex flex-col gap-4">
        <Combobox
          options={fruits}
          value={value}
          onValueChange={setValue}
          placeholder="Select a fruit"
          className="w-[280px]"
        />
        <p className="text-sm text-[var(--muted-foreground)]">
          Selected: {value || 'None'}
        </p>
      </div>
    );
  },
};

// Workaround for React import in render
import * as React from 'react';
