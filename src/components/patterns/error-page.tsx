import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import Warning from '@mui/icons-material/Warning';
import HelpOutline from '@mui/icons-material/HelpOutline';
import CloudOff from '@mui/icons-material/CloudOff';
import WifiOff from '@mui/icons-material/WifiOff';
import GppBad from '@mui/icons-material/GppBad';

const errorPageVariants = cva('flex flex-col items-center justify-center text-center px-4', {
  variants: {
    size: {
      full: 'min-h-screen',
      contained: 'min-h-[400px] py-16',
    },
  },
  defaultVariants: {
    size: 'full',
  },
});

export interface ErrorPageProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof errorPageVariants> {
  errorCode?: '400' | '401' | '403' | '404' | '500' | '502' | '503' | 'offline' | 'unknown';
  title?: string;
  description?: string;
  showHomeButton?: boolean;
  showBackButton?: boolean;
  homeButtonText?: string;
  backButtonText?: string;
  onHomeClick?: () => void;
  onBackClick?: () => void;
}

const errorConfig: Record<
  string,
  { icon: React.ElementType; title: string; description: string }
> = {
  '400': {
    icon: Warning,
    title: '잘못된 요청',
    description: '요청을 처리할 수 없습니다. 입력 내용을 확인해 주세요.',
  },
  '401': {
    icon: GppBad,
    title: '인증 필요',
    description: '이 페이지에 접근하려면 로그인이 필요합니다.',
  },
  '403': {
    icon: GppBad,
    title: '접근 권한 없음',
    description: '이 페이지에 접근할 권한이 없습니다.',
  },
  '404': {
    icon: HelpOutline,
    title: '페이지를 찾을 수 없음',
    description: '요청하신 페이지가 존재하지 않거나 이동되었습니다.',
  },
  '500': {
    icon: CloudOff,
    title: '서버 오류',
    description: '서버에서 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
  },
  '502': {
    icon: CloudOff,
    title: '게이트웨이 오류',
    description: '서버 연결에 문제가 발생했습니다.',
  },
  '503': {
    icon: CloudOff,
    title: '서비스 점검 중',
    description: '서비스가 일시적으로 중단되었습니다. 잠시 후 다시 시도해 주세요.',
  },
  offline: {
    icon: WifiOff,
    title: '네트워크 연결 없음',
    description: '인터넷 연결을 확인해 주세요.',
  },
  unknown: {
    icon: Warning,
    title: '알 수 없는 오류',
    description: '예상치 못한 오류가 발생했습니다.',
  },
};

const ErrorPage = React.forwardRef<HTMLDivElement, ErrorPageProps>(
  (
    {
      className,
      size,
      errorCode = '404',
      title,
      description,
      showHomeButton = true,
      showBackButton = true,
      homeButtonText = '홈으로 이동',
      backButtonText = '이전 페이지',
      onHomeClick,
      onBackClick,
      ...props
    },
    ref
  ) => {
    const config = errorConfig[errorCode] || errorConfig.unknown;
    const Icon = config.icon;
    const displayTitle = title || config.title;
    const displayDescription = description || config.description;

    return (
      <div ref={ref} className={cn(errorPageVariants({ size }), className)} {...props}>
        <div className="mb-6 rounded-full bg-[var(--muted)] p-6">
          <Icon className="h-16 w-16 text-[var(--muted-foreground)]" />
        </div>

        {errorCode !== 'offline' && errorCode !== 'unknown' && (
          <div className="mb-2 text-6xl font-bold text-[var(--color-gray-200)]">{errorCode}</div>
        )}

        <h1 className="mb-2 text-2xl font-semibold text-[var(--foreground)]">{displayTitle}</h1>
        <p className="mb-8 max-w-md text-[var(--muted-foreground)]">{displayDescription}</p>

        <div className="flex gap-3">
          {showBackButton && (
            <Button variant="outline" onClick={onBackClick || (() => window.history.back())}>
              {backButtonText}
            </Button>
          )}
          {showHomeButton && (
            <Button onClick={onHomeClick || (() => (window.location.href = '/'))}>
              {homeButtonText}
            </Button>
          )}
        </div>
      </div>
    );
  }
);
ErrorPage.displayName = 'ErrorPage';

export { ErrorPage, errorPageVariants };
