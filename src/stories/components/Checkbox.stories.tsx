import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['lg', 'default', 'sm'],
      description: 'Checkbox 크기',
    },
    invalid: {
      control: 'boolean',
      description: '오류 상태',
    },
    disabled: {
      control: 'boolean',
      description: '비활성화 상태',
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  args: {
    size: 'default',
  },
};

// With Label
export const WithLabel: Story = {
  render: () => (
    <div className="flex items-center space-x-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  ),
};

// All Sizes
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center space-x-2">
        <Checkbox id="lg" size="lg" />
        <Label htmlFor="lg">Large (24px)</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="default" size="default" />
        <Label htmlFor="default">Default (20px)</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="sm" size="sm" />
        <Label htmlFor="sm">Small (16px)</Label>
      </div>
    </div>
  ),
};

// States
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center space-x-2">
        <Checkbox id="unchecked" />
        <Label htmlFor="unchecked">Unchecked</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="checked" defaultChecked />
        <Label htmlFor="checked">Checked</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="indeterminate" checked="indeterminate" />
        <Label htmlFor="indeterminate">Indeterminate</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="invalid" invalid />
        <Label htmlFor="invalid" className="text-[var(--destructive)]">Invalid</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="disabled" disabled />
        <Label htmlFor="disabled" className="opacity-50">Disabled</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="disabled-checked" disabled defaultChecked />
        <Label htmlFor="disabled-checked" className="opacity-50">Disabled Checked</Label>
      </div>
    </div>
  ),
};

// Checkbox Group
export const CheckboxGroup: Story = {
  render: () => (
    <div className="space-y-4">
      <Label className="text-base font-medium">Select your interests</Label>
      <div className="space-y-2">
        <div className="flex items-center space-x-2">
          <Checkbox id="design" />
          <Label htmlFor="design">Design</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox id="development" />
          <Label htmlFor="development">Development</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox id="marketing" />
          <Label htmlFor="marketing">Marketing</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox id="sales" />
          <Label htmlFor="sales">Sales</Label>
        </div>
      </div>
    </div>
  ),
};

// Indeterminate Example
export const IndeterminateExample: Story = {
  render: () => (
    <div className="space-y-3">
      <div className="flex items-center space-x-2">
        <Checkbox id="parent" checked="indeterminate" />
        <Label htmlFor="parent" className="font-medium">Select All</Label>
      </div>
      <div className="ml-6 space-y-2">
        <div className="flex items-center space-x-2">
          <Checkbox id="child1" defaultChecked />
          <Label htmlFor="child1">Child Item 1</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox id="child2" />
          <Label htmlFor="child2">Child Item 2</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox id="child3" defaultChecked />
          <Label htmlFor="child3">Child Item 3</Label>
        </div>
      </div>
    </div>
  ),
};
