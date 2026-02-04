import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { OptionList } from '@/components/ui/option-list';

const meta = {
  title: 'Components/OptionList',
  component: OptionList,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof OptionList>;

export default meta;
type Story = StoryObj<typeof meta>;

const basicOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

const optionsWithDescription = [
  { value: 'react', label: 'React', description: 'A JavaScript library for building user interfaces' },
  { value: 'vue', label: 'Vue', description: 'The Progressive JavaScript Framework' },
  { value: 'angular', label: 'Angular', description: 'Platform for building mobile and desktop web applications' },
  { value: 'svelte', label: 'Svelte', description: 'Cybernetically enhanced web apps' },
];

const optionsWithDisabled = [
  { value: 'available1', label: 'Available Option 1' },
  { value: 'disabled1', label: 'Disabled Option', disabled: true },
  { value: 'available2', label: 'Available Option 2' },
  { value: 'disabled2', label: 'Another Disabled', disabled: true },
];

// Default (Single Select)
export const Default: Story = {
  render: () => {
    const [value, setValue] = React.useState<string>('');

    return (
      <div className="w-[300px]">
        <OptionList
          options={basicOptions}
          value={value}
          onValueChange={(v) => setValue(v as string)}
        />
        <p className="mt-2 text-sm text-gray-500">Selected: {value || 'None'}</p>
      </div>
    );
  },
};

// Multiple Select
export const MultipleSelect: Story = {
  render: () => {
    const [values, setValues] = React.useState<string[]>([]);

    return (
      <div className="w-[300px]">
        <OptionList
          options={basicOptions}
          value={values}
          onValueChange={(v) => setValues(v as string[])}
          multiple
        />
        <p className="mt-2 text-sm text-gray-500">
          Selected: {values.length > 0 ? values.join(', ') : 'None'}
        </p>
      </div>
    );
  },
};

// With Descriptions
export const WithDescriptions: Story = {
  render: () => {
    const [value, setValue] = React.useState<string>('');

    return (
      <div className="w-[400px]">
        <OptionList
          options={optionsWithDescription}
          value={value}
          onValueChange={(v) => setValue(v as string)}
        />
      </div>
    );
  },
};

// With Disabled Options
export const WithDisabledOptions: Story = {
  render: () => {
    const [value, setValue] = React.useState<string>('');

    return (
      <div className="w-[300px]">
        <OptionList
          options={optionsWithDisabled}
          value={value}
          onValueChange={(v) => setValue(v as string)}
        />
      </div>
    );
  },
};

// Pre-selected Value
export const PreSelectedValue: Story = {
  render: () => {
    const [value, setValue] = React.useState<string>('option2');

    return (
      <div className="w-[300px]">
        <OptionList
          options={basicOptions}
          value={value}
          onValueChange={(v) => setValue(v as string)}
        />
      </div>
    );
  },
};

// Multiple Pre-selected
export const MultiplePreSelected: Story = {
  render: () => {
    const [values, setValues] = React.useState<string[]>(['react', 'svelte']);

    return (
      <div className="w-[400px]">
        <OptionList
          options={optionsWithDescription}
          value={values}
          onValueChange={(v) => setValues(v as string[])}
          multiple
        />
      </div>
    );
  },
};
