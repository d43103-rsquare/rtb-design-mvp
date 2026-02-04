import type { Meta, StoryObj } from '@storybook/react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Components/Radio',
  component: RadioGroup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="option-one">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-one" id="option-one" />
        <Label htmlFor="option-one">Option One</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option-two" id="option-two" />
        <Label htmlFor="option-two">Option Two</Label>
      </div>
    </RadioGroup>
  ),
};

// All Sizes
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <Label className="mb-2 block font-medium">Large (24px)</Label>
        <RadioGroup defaultValue="lg-1">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="lg-1" id="lg-1" size="lg" />
            <Label htmlFor="lg-1">Option 1</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="lg-2" id="lg-2" size="lg" />
            <Label htmlFor="lg-2">Option 2</Label>
          </div>
        </RadioGroup>
      </div>
      <div>
        <Label className="mb-2 block font-medium">Default (20px)</Label>
        <RadioGroup defaultValue="default-1">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="default-1" id="default-1" size="default" />
            <Label htmlFor="default-1">Option 1</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="default-2" id="default-2" size="default" />
            <Label htmlFor="default-2">Option 2</Label>
          </div>
        </RadioGroup>
      </div>
      <div>
        <Label className="mb-2 block font-medium">Small (16px)</Label>
        <RadioGroup defaultValue="sm-1">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="sm-1" id="sm-1" size="sm" />
            <Label htmlFor="sm-1">Option 1</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="sm-2" id="sm-2" size="sm" />
            <Label htmlFor="sm-2">Option 2</Label>
          </div>
        </RadioGroup>
      </div>
    </div>
  ),
};

// States
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <Label className="mb-2 block font-medium">Default</Label>
        <RadioGroup defaultValue="state-1">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="state-1" id="state-1" />
            <Label htmlFor="state-1">Selected</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="state-2" id="state-2" />
            <Label htmlFor="state-2">Unselected</Label>
          </div>
        </RadioGroup>
      </div>
      <div>
        <Label className="mb-2 block font-medium text-[var(--destructive)]">Invalid</Label>
        <RadioGroup>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="invalid-1" id="invalid-1" invalid />
            <Label htmlFor="invalid-1" className="text-[var(--destructive)]">Option 1</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="invalid-2" id="invalid-2" invalid />
            <Label htmlFor="invalid-2" className="text-[var(--destructive)]">Option 2</Label>
          </div>
        </RadioGroup>
      </div>
      <div>
        <Label className="mb-2 block font-medium opacity-50">Disabled</Label>
        <RadioGroup disabled defaultValue="disabled-1">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="disabled-1" id="disabled-1" />
            <Label htmlFor="disabled-1" className="opacity-50">Option 1</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="disabled-2" id="disabled-2" />
            <Label htmlFor="disabled-2" className="opacity-50">Option 2</Label>
          </div>
        </RadioGroup>
      </div>
    </div>
  ),
};

// With Description
export const WithDescription: Story = {
  render: () => (
    <RadioGroup defaultValue="comfortable">
      <div className="flex items-start space-x-3">
        <RadioGroupItem value="default" id="r1" className="mt-1" />
        <div className="grid gap-1.5">
          <Label htmlFor="r1" className="font-medium">Default</Label>
          <p className="text-sm text-[var(--muted-foreground)]">
            The default option for most users.
          </p>
        </div>
      </div>
      <div className="flex items-start space-x-3">
        <RadioGroupItem value="comfortable" id="r2" className="mt-1" />
        <div className="grid gap-1.5">
          <Label htmlFor="r2" className="font-medium">Comfortable</Label>
          <p className="text-sm text-[var(--muted-foreground)]">
            More spacing between elements.
          </p>
        </div>
      </div>
      <div className="flex items-start space-x-3">
        <RadioGroupItem value="compact" id="r3" className="mt-1" />
        <div className="grid gap-1.5">
          <Label htmlFor="r3" className="font-medium">Compact</Label>
          <p className="text-sm text-[var(--muted-foreground)]">
            Dense layout with minimal spacing.
          </p>
        </div>
      </div>
    </RadioGroup>
  ),
};

// Horizontal Layout
export const HorizontalLayout: Story = {
  render: () => (
    <div>
      <Label className="mb-3 block font-medium">Select size</Label>
      <RadioGroup defaultValue="medium" className="flex gap-4">
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="small" id="h-small" />
          <Label htmlFor="h-small">Small</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="medium" id="h-medium" />
          <Label htmlFor="h-medium">Medium</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="large" id="h-large" />
          <Label htmlFor="h-large">Large</Label>
        </div>
      </RadioGroup>
    </div>
  ),
};
