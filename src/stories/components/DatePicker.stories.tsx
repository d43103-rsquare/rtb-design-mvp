import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { DatePicker } from '@/components/ui/date-picker';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Components/DatePicker',
  component: DatePicker,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  args: {
    placeholder: '날짜 선택',
    className: 'w-[280px]',
  },
};

// All Sizes
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div>
        <Label className="mb-2 block">Large</Label>
        <DatePicker
          placeholder="Large date picker"
          size="lg"
          className="w-[280px]"
        />
      </div>
      <div>
        <Label className="mb-2 block">Default</Label>
        <DatePicker
          placeholder="Default date picker"
          size="default"
          className="w-[280px]"
        />
      </div>
      <div>
        <Label className="mb-2 block">Small</Label>
        <DatePicker
          placeholder="Small date picker"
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
        <DatePicker
          placeholder="Default state"
          className="w-[280px]"
        />
      </div>
      <div>
        <Label className="mb-2 block">Error</Label>
        <DatePicker
          placeholder="Error state"
          error
          className="w-[280px]"
        />
      </div>
      <div>
        <Label className="mb-2 block">Disabled</Label>
        <DatePicker
          placeholder="Disabled state"
          disabled
          className="w-[280px]"
        />
      </div>
    </div>
  ),
};

// With Min/Max Date
export const WithMinMaxDate: Story = {
  render: () => {
    const today = new Date();
    const minDate = new Date(today.getFullYear(), today.getMonth(), 1);
    const maxDate = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    return (
      <div>
        <Label className="mb-2 block">이번 달만 선택 가능</Label>
        <DatePicker
          placeholder="날짜 선택"
          minDate={minDate}
          maxDate={maxDate}
          className="w-[280px]"
        />
      </div>
    );
  },
};

// Controlled
export const Controlled: Story = {
  render: () => {
    const [date, setDate] = React.useState<Date | undefined>(new Date());

    return (
      <div className="flex flex-col gap-4">
        <DatePicker
          value={date}
          onChange={setDate}
          placeholder="날짜 선택"
          className="w-[280px]"
        />
        <p className="text-sm text-[var(--muted-foreground)]">
          Selected: {date ? date.toLocaleDateString('ko-KR') : 'None'}
        </p>
      </div>
    );
  },
};

// With Preselected Date
export const WithPreselectedDate: Story = {
  render: () => (
    <DatePicker
      value={new Date()}
      placeholder="날짜 선택"
      className="w-[280px]"
    />
  ),
};
