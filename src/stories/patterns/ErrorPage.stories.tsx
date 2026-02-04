import type { Meta, StoryObj } from '@storybook/react';
import { ErrorPage } from '@/components/patterns/error-page';

const meta = {
  title: 'Patterns/ErrorPage',
  component: ErrorPage,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    errorCode: {
      control: 'select',
      options: ['400', '401', '403', '404', '500', '502', '503', 'offline', 'unknown'],
    },
    size: {
      control: 'select',
      options: ['full', 'contained'],
    },
  },
} satisfies Meta<typeof ErrorPage>;

export default meta;
type Story = StoryObj<typeof meta>;

// 404 Not Found
export const NotFound: Story = {
  args: {
    errorCode: '404',
    size: 'contained',
  },
};

// 500 Server Error
export const ServerError: Story = {
  args: {
    errorCode: '500',
    size: 'contained',
  },
};

// 403 Forbidden
export const Forbidden: Story = {
  args: {
    errorCode: '403',
    size: 'contained',
  },
};

// 401 Unauthorized
export const Unauthorized: Story = {
  args: {
    errorCode: '401',
    size: 'contained',
  },
};

// Offline
export const Offline: Story = {
  args: {
    errorCode: 'offline',
    size: 'contained',
  },
};

// 503 Service Unavailable
export const ServiceUnavailable: Story = {
  args: {
    errorCode: '503',
    size: 'contained',
  },
};

// Custom Error
export const CustomError: Story = {
  args: {
    errorCode: 'unknown',
    title: '결제 처리 실패',
    description: '결제 처리 중 문제가 발생했습니다. 카드 정보를 확인하시거나 다른 결제 수단을 이용해 주세요.',
    homeButtonText: '결제 페이지로',
    backButtonText: '장바구니로',
    size: 'contained',
  },
};

// Without Back Button
export const WithoutBackButton: Story = {
  args: {
    errorCode: '404',
    showBackButton: false,
    size: 'contained',
  },
};

// Full Screen
export const FullScreen: Story = {
  args: {
    errorCode: '404',
    size: 'full',
  },
  parameters: {
    layout: 'fullscreen',
  },
};

// All Error Codes
export const AllErrorCodes: Story = {
  render: () => (
    <div className="grid grid-cols-1 gap-8 p-8 md:grid-cols-2 lg:grid-cols-3">
      {(['400', '401', '403', '404', '500', '502', '503', 'offline'] as const).map((code) => (
        <div key={code} className="rounded-lg border p-4">
          <ErrorPage
            errorCode={code}
            size="contained"
            showHomeButton={false}
            showBackButton={false}
          />
        </div>
      ))}
    </div>
  ),
  parameters: {
    layout: 'fullscreen',
  },
};
