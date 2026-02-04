import type { Meta, StoryObj } from '@storybook/react';
import { HeaderNavigation } from '@/components/patterns/header-navigation';
import Business from '@mui/icons-material/Business';

const meta = {
  title: 'Patterns/HeaderNavigation',
  component: HeaderNavigation,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof HeaderNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

const Logo = () => (
  <div className="flex items-center gap-2">
    <Business className="h-8 w-8 text-primary-500" />
    <span className="text-lg font-bold text-gray-900">Modulor</span>
  </div>
);

const basicNavItems = [
  { label: '대시보드', href: '/dashboard', active: true },
  { label: '시설관리', href: '/facility' },
  { label: '입주민', href: '/residents' },
  { label: '커뮤니티', href: '/community' },
];

const navItemsWithDropdown = [
  { label: '대시보드', href: '/dashboard', active: true },
  {
    label: '시설관리',
    href: '/facility',
    children: [
      { label: '건물관리', href: '/facility/building' },
      { label: '시설예약', href: '/facility/reservation' },
      { label: '유지보수', href: '/facility/maintenance' },
    ],
  },
  {
    label: '입주민',
    href: '/residents',
    children: [
      { label: '세대관리', href: '/residents/household' },
      { label: '회원관리', href: '/residents/members' },
      { label: '차량관리', href: '/residents/vehicles' },
    ],
  },
  { label: '게시판', href: '/board' },
  { label: '설정', href: '/settings' },
];

const sampleUser = {
  name: '홍길동',
  email: 'hong@example.com',
  role: '관리자',
};

// Default
export const Default: Story = {
  args: {
    logo: <Logo />,
    navItems: basicNavItems,
    user: sampleUser,
    notificationCount: 3,
  },
};

// With Dropdown Menus
export const WithDropdownMenus: Story = {
  args: {
    logo: <Logo />,
    navItems: navItemsWithDropdown,
    user: sampleUser,
    notificationCount: 5,
  },
};

// Logged Out State
export const LoggedOut: Story = {
  args: {
    logo: <Logo />,
    navItems: [
      { label: '서비스 소개', href: '/about' },
      { label: '기능', href: '/features' },
      { label: '가격', href: '/pricing' },
      { label: '고객사례', href: '/cases' },
    ],
    showNotifications: false,
  },
};

// With Avatar
export const WithAvatar: Story = {
  args: {
    logo: <Logo />,
    navItems: basicNavItems,
    user: {
      ...sampleUser,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
    },
    notificationCount: 12,
  },
};

// No Notifications
export const NoNotifications: Story = {
  args: {
    logo: <Logo />,
    navItems: basicNavItems,
    user: sampleUser,
    showNotifications: false,
  },
};

// Minimal
export const Minimal: Story = {
  args: {
    logo: <Logo />,
    navItems: [
      { label: '홈', href: '/', active: true },
      { label: '소개', href: '/about' },
      { label: '문의', href: '/contact' },
    ],
    showSearch: false,
    showNotifications: false,
  },
};

// E-commerce Style
export const Ecommerce: Story = {
  args: {
    logo: (
      <div className="flex items-center gap-2">
        <span className="text-xl font-bold text-primary-500">SHOP</span>
      </div>
    ),
    navItems: [
      { label: '신상품', href: '/new', active: true },
      {
        label: '카테고리',
        href: '/category',
        children: [
          { label: '의류', href: '/category/clothing' },
          { label: '가방', href: '/category/bags' },
          { label: '신발', href: '/category/shoes' },
          { label: '액세서리', href: '/category/accessories' },
        ],
      },
      { label: '베스트', href: '/best' },
      { label: '이벤트', href: '/event' },
    ],
    user: {
      name: '김쇼핑',
      email: 'shop@example.com',
    },
    notificationCount: 2,
  },
};

// Admin Dashboard
export const AdminDashboard: Story = {
  args: {
    logo: (
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded bg-primary-500 text-sm font-bold text-white">
          A
        </div>
        <span className="font-semibold text-gray-900">Admin Panel</span>
      </div>
    ),
    navItems: [
      { label: '대시보드', href: '/admin', active: true },
      {
        label: '사용자',
        href: '/admin/users',
        children: [
          { label: '사용자 목록', href: '/admin/users/list' },
          { label: '권한 관리', href: '/admin/users/permissions' },
          { label: '활동 로그', href: '/admin/users/logs' },
        ],
      },
      {
        label: '콘텐츠',
        href: '/admin/content',
        children: [
          { label: '게시글', href: '/admin/content/posts' },
          { label: '페이지', href: '/admin/content/pages' },
          { label: '미디어', href: '/admin/content/media' },
        ],
      },
      { label: '분석', href: '/admin/analytics' },
      { label: '설정', href: '/admin/settings' },
    ],
    user: {
      name: '관리자',
      email: 'admin@example.com',
      role: 'Super Admin',
    },
    notificationCount: 8,
  },
};
