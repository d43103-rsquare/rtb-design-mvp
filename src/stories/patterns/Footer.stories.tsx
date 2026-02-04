import type { Meta, StoryObj } from '@storybook/react';
import { Footer } from '@/components/patterns/footer';
import Business from '@mui/icons-material/Business';

const meta = {
  title: 'Patterns/Footer',
  component: Footer,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

const Logo = () => (
  <div className="flex items-center gap-2">
    <Business className="h-8 w-8 text-primary-500" />
  </div>
);

// Simple Footer
export const Simple: Story = {
  args: {
    variant: 'simple',
    logo: <Logo />,
    companyName: 'Modulor',
    bottomLinks: [
      { label: '이용약관', href: '/terms' },
      { label: '개인정보처리방침', href: '/privacy' },
      { label: '고객센터', href: '/support' },
    ],
  },
};

// Detailed Footer
export const Detailed: Story = {
  args: {
    variant: 'detailed',
    logo: <Logo />,
    companyName: '(주) 모듈러',
    companyInfo: {
      address: '서울특별시 강남구 테헤란로 123, 모듈러빌딩 10층',
      tel: '02-1234-5678',
      fax: '02-1234-5679',
      email: 'contact@modulor.co.kr',
      businessNumber: '123-45-67890',
    },
    sections: [
      {
        title: '서비스',
        links: [
          { label: '시설관리', href: '/service/facility' },
          { label: '입주민관리', href: '/service/resident' },
          { label: '커뮤니티', href: '/service/community' },
          { label: '고지서관리', href: '/service/billing' },
        ],
      },
      {
        title: '고객지원',
        links: [
          { label: '자주묻는질문', href: '/support/faq' },
          { label: '1:1 문의', href: '/support/inquiry' },
          { label: '공지사항', href: '/support/notice' },
          { label: '이용가이드', href: '/support/guide' },
        ],
      },
      {
        title: '회사소개',
        links: [
          { label: '회사소개', href: '/about' },
          { label: '채용정보', href: '/careers' },
          { label: '파트너십', href: '/partners' },
          { label: '뉴스룸', href: '/news' },
        ],
      },
    ],
    bottomLinks: [
      { label: '이용약관', href: '/terms' },
      { label: '개인정보처리방침', href: '/privacy' },
      { label: '사업자정보확인', href: '/business-info' },
    ],
  },
};

// Minimal Footer
export const Minimal: Story = {
  args: {
    variant: 'simple',
    companyName: 'Company Name',
    copyright: '© 2024 Company Name',
  },
};

// With Links Only
export const LinksOnly: Story = {
  args: {
    variant: 'detailed',
    companyName: 'Modulor Design System',
    sections: [
      {
        title: 'Foundation',
        links: [
          { label: 'Colors', href: '/colors' },
          { label: 'Typography', href: '/typography' },
          { label: 'Spacing', href: '/spacing' },
          { label: 'Icons', href: '/icons' },
        ],
      },
      {
        title: 'Components',
        links: [
          { label: 'Button', href: '/components/button' },
          { label: 'Input', href: '/components/input' },
          { label: 'Table', href: '/components/table' },
          { label: 'Modal', href: '/components/modal' },
        ],
      },
      {
        title: 'Patterns',
        links: [
          { label: 'Forms', href: '/patterns/forms' },
          { label: 'Navigation', href: '/patterns/navigation' },
          { label: 'Data Display', href: '/patterns/data-display' },
          { label: 'Feedback', href: '/patterns/feedback' },
        ],
      },
    ],
    bottomLinks: [
      { label: 'GitHub', href: 'https://github.com' },
      { label: 'Documentation', href: '/docs' },
    ],
  },
};

// E-commerce Footer
export const Ecommerce: Story = {
  args: {
    variant: 'detailed',
    logo: <Logo />,
    companyName: '온라인 쇼핑몰',
    companyInfo: {
      address: '서울특별시 서초구 서초대로 456',
      tel: '1588-1234',
      email: 'shop@example.com',
      businessNumber: '987-65-43210',
    },
    sections: [
      {
        title: '쇼핑 안내',
        links: [
          { label: '이용안내', href: '/guide' },
          { label: '배송안내', href: '/shipping' },
          { label: '교환/반품', href: '/return' },
          { label: '적립금 안내', href: '/points' },
        ],
      },
      {
        title: '고객센터',
        links: [
          { label: 'FAQ', href: '/faq' },
          { label: '1:1 문의', href: '/inquiry' },
          { label: '상품 Q&A', href: '/product-qna' },
          { label: '주문/배송 조회', href: '/order-tracking' },
        ],
      },
      {
        title: '회원 서비스',
        links: [
          { label: '마이페이지', href: '/mypage' },
          { label: '위시리스트', href: '/wishlist' },
          { label: '쿠폰함', href: '/coupons' },
          { label: '회원등급 안내', href: '/membership' },
        ],
      },
    ],
    bottomLinks: [
      { label: '이용약관', href: '/terms' },
      { label: '개인정보처리방침', href: '/privacy' },
      { label: '이메일무단수집거부', href: '/email-policy' },
    ],
  },
};

// Dark Theme (using className override)
export const DarkTheme: Story = {
  args: {
    variant: 'detailed',
    className: 'bg-gray-900 border-gray-800 [&_h3]:text-white [&_h4]:text-white [&_p]:text-gray-400 [&_a]:text-gray-400 [&_a:hover]:text-white [&_.border-gray-200]:border-gray-700',
    logo: <Business className="h-8 w-8 text-primary-400" />,
    companyName: 'Modulor',
    companyInfo: {
      address: '서울특별시 강남구 테헤란로 123',
      tel: '02-1234-5678',
      email: 'contact@modulor.co.kr',
    },
    sections: [
      {
        title: '제품',
        links: [
          { label: '기능', href: '/features' },
          { label: '가격', href: '/pricing' },
          { label: '고객사례', href: '/cases' },
        ],
      },
      {
        title: '지원',
        links: [
          { label: '문서', href: '/docs' },
          { label: 'API', href: '/api' },
          { label: '상태', href: '/status' },
        ],
      },
    ],
    bottomLinks: [
      { label: '이용약관', href: '/terms' },
      { label: '개인정보처리방침', href: '/privacy' },
    ],
  },
};
