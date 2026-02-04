import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { SideNavigation } from '@/components/patterns/side-navigation';
import Home from '@mui/icons-material/Home';
import Business from '@mui/icons-material/Business';
import People from '@mui/icons-material/People';
import Chat from '@mui/icons-material/Chat';
import Settings from '@mui/icons-material/Settings';
import Description from '@mui/icons-material/Description';
import Notifications from '@mui/icons-material/Notifications';
import CalendarTodayToday from '@mui/icons-material/CalendarTodayToday';
import BarChart from '@mui/icons-material/BarChart';
import CreditCard from '@mui/icons-material/CreditCard';
import ShoppingCart from '@mui/icons-material/ShoppingCart';
import Inventory from '@mui/icons-material/Inventory';
import LocalShipping from '@mui/icons-material/LocalShipping';
import HelpOutline from '@mui/icons-material/HelpOutline';
import Logout from '@mui/icons-material/Logout';
import type { SvgIconComponent } from '@mui/icons-material';

const meta = {
  title: 'Patterns/SideNavigation',
  component: SideNavigation,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SideNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

const createItem = (
  id: string,
  label: string,
  icon?: SvgIconComponent,
  options?: { active?: boolean; badge?: string | number; children?: ReturnType<typeof createItem>[] }
) => ({
  id,
  label,
  href: `/${id}`,
  icon,
  ...options,
});

const basicSections = [
  {
    items: [
      createItem('dashboard', '대시보드', Home, { active: true }),
      createItem('facility', '시설관리', Business),
      createItem('residents', '입주민', People),
      createItem('community', '커뮤니티', Chat),
      createItem('settings', '설정', Settings),
    ],
  },
];

const sectionsWithGroups = [
  {
    title: '메인',
    items: [
      createItem('dashboard', '대시보드', Home, { active: true }),
      createItem('analytics', '분석', BarChart, { badge: 'NEW' }),
    ],
  },
  {
    title: '관리',
    items: [
      createItem('facility', '시설관리', Business, {
        children: [
          createItem('facility-building', '건물관리'),
          createItem('facility-reservation', '시설예약'),
          createItem('facility-maintenance', '유지보수'),
        ],
      }),
      createItem('residents', '입주민', People, {
        children: [
          createItem('residents-household', '세대관리'),
          createItem('residents-members', '회원관리', undefined, { active: true }),
          createItem('residents-vehicles', '차량관리'),
        ],
      }),
    ],
  },
  {
    title: '커뮤니티',
    items: [
      createItem('board', '게시판', Description),
      createItem('notifications', '알림', Notifications, { badge: 5 }),
      createItem('calendar', '일정', CalendarToday),
    ],
  },
];

// Default
export const Default: Story = {
  args: {
    sections: basicSections,
  },
  decorators: [
    (Story) => (
      <div className="h-screen">
        <Story />
      </div>
    ),
  ],
};

// With Section Groups
export const WithSectionGroups: Story = {
  args: {
    sections: sectionsWithGroups,
  },
  decorators: [
    (Story) => (
      <div className="h-screen">
        <Story />
      </div>
    ),
  ],
};

// With Header
export const WithHeader: Story = {
  args: {
    sections: basicSections,
    header: (
      <div className="flex items-center gap-2">
        <Business className="h-8 w-8 text-primary-500" />
        <div>
          <p className="font-semibold text-gray-900">Modulor</p>
          <p className="text-xs text-gray-500">관리자 패널</p>
        </div>
      </div>
    ),
  },
  decorators: [
    (Story) => (
      <div className="h-screen">
        <Story />
      </div>
    ),
  ],
};

// With Footer
export const WithFooter: Story = {
  args: {
    sections: basicSections,
    header: (
      <div className="flex items-center gap-2">
        <Business className="h-8 w-8 text-primary-500" />
        <span className="font-semibold">Modulor</span>
      </div>
    ),
    footer: (
      <div className="space-y-2">
        <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-gray-600 hover:bg-gray-100">
          <HelpOutline className="h-5 w-5" />
          도움말
        </button>
        <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50">
          <Logout className="h-5 w-5" />
          로그아웃
        </button>
      </div>
    ),
  },
  decorators: [
    (Story) => (
      <div className="h-screen">
        <Story />
      </div>
    ),
  ],
};

// Floating Variant
export const Floating: Story = {
  args: {
    variant: 'floating',
    sections: basicSections,
  },
  decorators: [
    (Story) => (
      <div className="h-screen bg-gray-100 p-4">
        <Story />
      </div>
    ),
  ],
};

// Collapsed
export const Collapsed: Story = {
  render: () => {
    const [collapsed, setCollapsed] = React.useState(true);

    return (
      <div className="flex h-screen">
        <SideNavigation
          sections={basicSections}
          collapsed={collapsed}
          header={
            collapsed ? (
              <Business className="mx-auto h-8 w-8 text-primary-500" />
            ) : (
              <div className="flex items-center gap-2">
                <Business className="h-8 w-8 text-primary-500" />
                <span className="font-semibold">Modulor</span>
              </div>
            )
          }
        />
        <div className="flex-1 p-4">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="rounded bg-gray-200 px-3 py-1 text-sm"
          >
            {collapsed ? 'Expand' : 'Collapse'}
          </button>
        </div>
      </div>
    );
  },
};

// E-commerce
export const Ecommerce: Story = {
  args: {
    sections: [
      {
        title: '대시보드',
        items: [
          createItem('overview', '개요', Home, { active: true }),
          createItem('analytics', '분석', BarChart),
        ],
      },
      {
        title: '주문',
        items: [
          createItem('orders', '주문관리', ShoppingCart, { badge: 12 }),
          createItem('shipping', '배송관리', LocalShipping),
          createItem('payments', '결제관리', CreditCard),
        ],
      },
      {
        title: '상품',
        items: [
          createItem('products', '상품관리', Inventory, {
            children: [
              createItem('products-list', '상품목록'),
              createItem('products-add', '상품등록'),
              createItem('products-category', '카테고리'),
            ],
          }),
        ],
      },
      {
        title: '고객',
        items: [
          createItem('customers', '고객관리', People),
          createItem('reviews', '리뷰관리', Chat, { badge: 'NEW' }),
        ],
      },
      {
        title: '설정',
        items: [createItem('settings', '설정', Settings)],
      },
    ],
    header: (
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded bg-primary-500 font-bold text-white">
          S
        </div>
        <span className="font-semibold">Shop Admin</span>
      </div>
    ),
  },
  decorators: [
    (Story) => (
      <div className="h-screen">
        <Story />
      </div>
    ),
  ],
};

// Compact Size
export const Compact: Story = {
  args: {
    size: 'compact',
    sections: basicSections,
  },
  decorators: [
    (Story) => (
      <div className="h-screen">
        <Story />
      </div>
    ),
  ],
};

// Wide Size
export const Wide: Story = {
  args: {
    size: 'wide',
    sections: sectionsWithGroups,
    header: (
      <div className="flex items-center gap-3">
        <Business className="h-10 w-10 text-primary-500" />
        <div>
          <p className="font-semibold text-gray-900">아파트 관리 시스템</p>
          <p className="text-sm text-gray-500">Modulor Property Management</p>
        </div>
      </div>
    ),
  },
  decorators: [
    (Story) => (
      <div className="h-screen">
        <Story />
      </div>
    ),
  ],
};
