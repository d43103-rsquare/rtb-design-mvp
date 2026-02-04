import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Filter, ActiveFilters } from '@/components/patterns/filter';

const meta = {
  title: 'Patterns/Filter',
  component: Filter,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Filter>;

export default meta;
type Story = StoryObj<typeof meta>;

const basicFields = [
  { id: 'search', label: '검색어', type: 'text' as const, placeholder: '검색어를 입력하세요' },
  {
    id: 'status',
    label: '상태',
    type: 'select' as const,
    placeholder: '전체',
    options: [
      { value: 'active', label: '활성' },
      { value: 'inactive', label: '비활성' },
      { value: 'pending', label: '대기중' },
    ],
  },
  {
    id: 'category',
    label: '카테고리',
    type: 'select' as const,
    placeholder: '전체',
    options: [
      { value: 'notice', label: '공지사항' },
      { value: 'event', label: '이벤트' },
      { value: 'qna', label: 'Q&A' },
    ],
  },
  { id: 'date', label: '등록일', type: 'date' as const },
];

// Default
export const Default: Story = {
  render: () => {
    const [values, setValues] = React.useState<Record<string, string>>({});

    return (
      <div className="w-full max-w-4xl">
        <Filter
          fields={basicFields}
          values={values}
          onValuesChange={setValues}
          onSearch={() => console.log('Search:', values)}
          onReset={() => console.log('Reset')}
        />
      </div>
    );
  },
};

// With Pre-filled Values
export const WithValues: Story = {
  render: () => {
    const [values, setValues] = React.useState<Record<string, string>>({
      search: '테스트',
      status: 'active',
    });

    return (
      <div className="w-full max-w-4xl">
        <Filter
          fields={basicFields}
          values={values}
          onValuesChange={setValues}
          onSearch={() => console.log('Search:', values)}
        />
      </div>
    );
  },
};

// Vertical Layout
export const VerticalLayout: Story = {
  render: () => {
    const [values, setValues] = React.useState<Record<string, string>>({});

    return (
      <div className="w-full max-w-sm">
        <Filter
          fields={basicFields.slice(0, 3)}
          values={values}
          onValuesChange={setValues}
          layout="vertical"
        />
      </div>
    );
  },
};

// Search Only
export const SearchOnly: Story = {
  render: () => {
    const [values, setValues] = React.useState<Record<string, string>>({});

    return (
      <div className="w-full max-w-2xl">
        <Filter
          fields={[
            { id: 'search', label: '검색', type: 'text', placeholder: '이름, 이메일, 전화번호로 검색' },
          ]}
          values={values}
          onValuesChange={setValues}
          showResetButton={false}
        />
      </div>
    );
  },
};

// Complex Filter
export const ComplexFilter: Story = {
  render: () => {
    const [values, setValues] = React.useState<Record<string, string>>({});

    const complexFields = [
      { id: 'keyword', label: '검색어', type: 'text' as const, placeholder: '검색어 입력' },
      {
        id: 'building',
        label: '건물',
        type: 'select' as const,
        placeholder: '전체',
        options: [
          { value: '101', label: '101동' },
          { value: '102', label: '102동' },
          { value: '103', label: '103동' },
        ],
      },
      {
        id: 'floor',
        label: '층수',
        type: 'select' as const,
        placeholder: '전체',
        options: [
          { value: '1-5', label: '1~5층' },
          { value: '6-10', label: '6~10층' },
          { value: '11-15', label: '11~15층' },
          { value: '16-20', label: '16~20층' },
        ],
      },
      {
        id: 'type',
        label: '유형',
        type: 'select' as const,
        placeholder: '전체',
        options: [
          { value: 'apartment', label: '아파트' },
          { value: 'officetel', label: '오피스텔' },
          { value: 'villa', label: '빌라' },
        ],
      },
      { id: 'startDate', label: '시작일', type: 'date' as const },
      { id: 'endDate', label: '종료일', type: 'date' as const },
    ];

    return (
      <div className="w-full max-w-5xl">
        <Filter
          fields={complexFields}
          values={values}
          onValuesChange={setValues}
          onSearch={() => console.log('Search:', values)}
        />
      </div>
    );
  },
};

// With Active Filters
export const WithActiveFilters: Story = {
  render: () => {
    const [values, setValues] = React.useState<Record<string, string>>({
      search: '홍길동',
      status: 'active',
      category: 'notice',
    });

    const activeFilters = [
      { id: 'search', label: '검색어', value: '홍길동' },
      { id: 'status', label: '상태', value: '활성' },
      { id: 'category', label: '카테고리', value: '공지사항' },
    ].filter((f) => values[f.id]);

    const handleRemove = (id: string) => {
      setValues((prev) => ({ ...prev, [id]: '' }));
    };

    const handleClearAll = () => {
      setValues({});
    };

    return (
      <div className="w-full max-w-4xl space-y-4">
        <Filter
          fields={basicFields}
          values={values}
          onValuesChange={setValues}
          onSearch={() => console.log('Search:', values)}
        />
        <ActiveFilters
          filters={activeFilters}
          onRemove={handleRemove}
          onClearAll={handleClearAll}
        />
      </div>
    );
  },
};

// Without Buttons
export const WithoutButtons: Story = {
  render: () => {
    const [values, setValues] = React.useState<Record<string, string>>({});

    return (
      <div className="w-full max-w-4xl">
        <Filter
          fields={basicFields.slice(0, 2)}
          values={values}
          onValuesChange={setValues}
          showSearchButton={false}
          showResetButton={false}
        />
      </div>
    );
  },
};
