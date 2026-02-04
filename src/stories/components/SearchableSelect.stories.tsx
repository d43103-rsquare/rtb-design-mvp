import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { SearchableSelect } from '@/components/ui/searchable-select';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Components/SearchableSelect',
  component: SearchableSelect,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SearchableSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

const countries = [
  { value: 'kr', label: '대한민국', description: 'Republic of Korea' },
  { value: 'us', label: '미국', description: 'United States of America' },
  { value: 'jp', label: '일본', description: 'Japan' },
  { value: 'cn', label: '중국', description: 'China' },
  { value: 'de', label: '독일', description: 'Germany' },
  { value: 'fr', label: '프랑스', description: 'France' },
  { value: 'uk', label: '영국', description: 'United Kingdom' },
  { value: 'au', label: '호주', description: 'Australia' },
];

const simpleOptions = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'blueberry', label: 'Blueberry' },
  { value: 'grapes', label: 'Grapes' },
  { value: 'pineapple', label: 'Pineapple' },
];

// Default
export const Default: Story = {
  args: {
    options: simpleOptions,
    placeholder: '선택하세요',
    searchPlaceholder: '검색...',
    className: 'w-[280px]',
  },
};

// With Descriptions
export const WithDescriptions: Story = {
  args: {
    options: countries,
    placeholder: '국가 선택',
    searchPlaceholder: '국가 검색...',
    className: 'w-[320px]',
  },
};

// All Sizes
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div>
        <Label className="mb-2 block">Large</Label>
        <SearchableSelect
          options={simpleOptions}
          placeholder="Large searchable select"
          size="lg"
          className="w-[280px]"
        />
      </div>
      <div>
        <Label className="mb-2 block">Default</Label>
        <SearchableSelect
          options={simpleOptions}
          placeholder="Default searchable select"
          size="default"
          className="w-[280px]"
        />
      </div>
      <div>
        <Label className="mb-2 block">Small</Label>
        <SearchableSelect
          options={simpleOptions}
          placeholder="Small searchable select"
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
        <SearchableSelect
          options={simpleOptions}
          placeholder="Default state"
          className="w-[280px]"
        />
      </div>
      <div>
        <Label className="mb-2 block">Error</Label>
        <SearchableSelect
          options={simpleOptions}
          placeholder="Error state"
          error
          className="w-[280px]"
        />
      </div>
      <div>
        <Label className="mb-2 block">Disabled</Label>
        <SearchableSelect
          options={simpleOptions}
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
    <SearchableSelect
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
    const [value, setValue] = React.useState('kr');

    return (
      <div className="flex flex-col gap-4">
        <SearchableSelect
          options={countries}
          value={value}
          onValueChange={setValue}
          placeholder="국가 선택"
          searchPlaceholder="국가 검색..."
          className="w-[320px]"
        />
        <p className="text-sm text-[var(--muted-foreground)]">
          Selected: {value || 'None'}
        </p>
      </div>
    );
  },
};

// Empty State
export const EmptyState: Story = {
  render: () => (
    <SearchableSelect
      options={[]}
      placeholder="선택하세요"
      emptyMessage="검색 결과가 없습니다"
      className="w-[280px]"
    />
  ),
};
