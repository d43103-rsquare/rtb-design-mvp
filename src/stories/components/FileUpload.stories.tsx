import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { FileUpload } from '@/components/ui/file-upload';

const meta = {
  title: 'Components/FileUpload',
  component: FileUpload,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  render: () => {
    const [file, setFile] = React.useState<File | null>(null);

    return (
      <div className="w-[400px]">
        <FileUpload
          value={file}
          onChange={(f) => setFile(f as File | null)}
        />
      </div>
    );
  },
};

// Multiple Files
export const MultipleFiles: Story = {
  render: () => {
    const [files, setFiles] = React.useState<File[]>([]);

    return (
      <div className="w-[400px]">
        <FileUpload
          multiple
          value={files}
          onChange={(f) => setFiles(f as File[])}
        />
      </div>
    );
  },
};

// With Accept Filter
export const ImageOnly: Story = {
  render: () => {
    const [file, setFile] = React.useState<File | null>(null);

    return (
      <div className="w-[400px]">
        <FileUpload
          accept="image/*"
          value={file}
          onChange={(f) => setFile(f as File | null)}
        />
      </div>
    );
  },
};

// With Max Size
export const WithMaxSize: Story = {
  render: () => {
    const [file, setFile] = React.useState<File | null>(null);

    return (
      <div className="w-[400px]">
        <FileUpload
          maxSize={5 * 1024 * 1024} // 5MB
          value={file}
          onChange={(f) => setFile(f as File | null)}
          helperText="Maximum file size: 5MB"
        />
      </div>
    );
  },
};

// Error State
export const ErrorState: Story = {
  render: () => {
    const [file, setFile] = React.useState<File | null>(null);

    return (
      <div className="w-[400px]">
        <FileUpload
          error
          helperText="Please upload a valid file"
          value={file}
          onChange={(f) => setFile(f as File | null)}
        />
      </div>
    );
  },
};

// Disabled
export const Disabled: Story = {
  render: () => (
    <div className="w-[400px]">
      <FileUpload disabled />
    </div>
  ),
};

// PDF Only
export const PDFOnly: Story = {
  render: () => {
    const [file, setFile] = React.useState<File | null>(null);

    return (
      <div className="w-[400px]">
        <FileUpload
          accept=".pdf"
          value={file}
          onChange={(f) => setFile(f as File | null)}
        />
      </div>
    );
  },
};
