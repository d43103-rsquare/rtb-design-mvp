import type { Meta, StoryObj } from '@storybook/react';
import { SectionHeader } from '@/components/patterns/section-header';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import People from '@mui/icons-material/People';
import Add from '@mui/icons-material/Add';
import Download from '@mui/icons-material/Download';
import FilterList from '@mui/icons-material/FilterList';
import ArrowBack from '@mui/icons-material/ArrowBack';
import Settings from '@mui/icons-material/Settings';
import Business from '@mui/icons-material/Business';

const meta = {
  title: 'Patterns/SectionHeader',
  component: SectionHeader,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
    },
    border: {
      control: 'select',
      options: ['none', 'bottom'],
    },
  },
} satisfies Meta<typeof SectionHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default
export const Default: Story = {
  args: {
    title: '회원 관리',
  },
};

// With Description
export const WithDescription: Story = {
  args: {
    title: '회원 관리',
    description: '시스템에 등록된 모든 회원을 조회하고 관리할 수 있습니다.',
  },
};

// With Actions
export const WithActions: Story = {
  args: {
    title: '회원 관리',
    description: '시스템에 등록된 모든 회원을 조회하고 관리할 수 있습니다.',
    actions: (
      <>
        <Button variant="outline" size="sm">
          <FilterList className="mr-1.5 h-4 w-4" />
          필터
        </Button>
        <Button variant="outline" size="sm">
          <Download className="mr-1.5 h-4 w-4" />
          내보내기
        </Button>
        <Button size="sm">
          <Add className="mr-1.5 h-4 w-4" />
          회원 추가
        </Button>
      </>
    ),
  },
};

// With Icon
export const WithIcon: Story = {
  args: {
    title: '입주민 관리',
    description: '등록된 입주민 정보를 확인하세요.',
    icon: (
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100">
        <People className="h-5 w-5 text-primary-600" />
      </div>
    ),
    actions: (
      <Button size="sm">
        <Add className="mr-1.5 h-4 w-4" />
        추가
      </Button>
    ),
  },
};

// With Badge
export const WithBadge: Story = {
  args: {
    title: '알림 설정',
    badge: <Badge variant="secondary">NEW</Badge>,
    description: '알림 수신 방법을 설정하세요.',
  },
};

// With Back Button
export const WithBackButton: Story = {
  args: {
    title: '회원 상세',
    description: '회원 정보를 확인하고 수정할 수 있습니다.',
    backButton: (
      <Button variant="ghost" size="icon" className="h-8 w-8">
        <ArrowBack className="h-4 w-4" />
      </Button>
    ),
    actions: (
      <>
        <Button variant="outline" size="sm">
          수정
        </Button>
        <Button variant="destructive" size="sm">
          삭제
        </Button>
      </>
    ),
  },
};

// With Border
export const WithBorder: Story = {
  args: {
    title: '시설 관리',
    description: '건물 내 시설을 관리합니다.',
    border: 'bottom',
    actions: (
      <Button size="sm">
        <Add className="mr-1.5 h-4 w-4" />
        시설 추가
      </Button>
    ),
  },
};

// Small Size
export const SmallSize: Story = {
  args: {
    size: 'sm',
    title: '최근 활동',
    description: '최근 7일간의 활동 내역입니다.',
    actions: (
      <Button variant="link" size="sm" className="h-auto p-0">
        전체보기
      </Button>
    ),
  },
};

// Large Size
export const LargeSize: Story = {
  args: {
    size: 'lg',
    title: '대시보드',
    description: '전체 시스템 현황을 한눈에 확인하세요.',
    icon: (
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100">
        <Business className="h-6 w-6 text-primary-600" />
      </div>
    ),
    actions: (
      <>
        <Button variant="outline">
          <Download className="mr-1.5 h-4 w-4" />
          보고서 다운로드
        </Button>
        <Button variant="outline" size="icon">
          <Settings className="h-4 w-4" />
        </Button>
      </>
    ),
  },
};

// Page Header Style
export const PageHeader: Story = {
  args: {
    size: 'lg',
    border: 'bottom',
    title: '건물 관리',
    description: '등록된 건물의 정보를 관리하고 새로운 건물을 추가할 수 있습니다.',
    icon: (
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
        <Business className="h-6 w-6 text-blue-600" />
      </div>
    ),
    badge: (
      <Badge variant="outline" className="ml-2">
        12개 건물
      </Badge>
    ),
    actions: (
      <>
        <Button variant="outline">
          <Download className="mr-1.5 h-4 w-4" />
          내보내기
        </Button>
        <Button>
          <Add className="mr-1.5 h-4 w-4" />
          건물 추가
        </Button>
      </>
    ),
  },
};

// All Sizes Comparison
export const AllSizes: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <p className="mb-2 text-sm text-gray-500">Small</p>
        <SectionHeader
          size="sm"
          title="작은 섹션 헤더"
          description="작은 크기의 섹션 헤더입니다."
          border="bottom"
        />
      </div>
      <div>
        <p className="mb-2 text-sm text-gray-500">Default</p>
        <SectionHeader
          size="default"
          title="기본 섹션 헤더"
          description="기본 크기의 섹션 헤더입니다."
          border="bottom"
        />
      </div>
      <div>
        <p className="mb-2 text-sm text-gray-500">Large</p>
        <SectionHeader
          size="lg"
          title="큰 섹션 헤더"
          description="큰 크기의 섹션 헤더입니다."
          border="bottom"
        />
      </div>
    </div>
  ),
};
