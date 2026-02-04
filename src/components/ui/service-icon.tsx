import * as React from 'react';
import { cn } from '@/lib/utils';

export type ServiceIconName =
  | 'facility'
  | 'call'
  | 'maintenance'
  | 'accounting'
  | 'smart-complex'
  | 'qa'
  | 'workflow'
  | 'parking'
  | 'messaging'
  | 'tax'
  | 'vote'
  | 'payroll'
  | 'voice'
  | 'notice';

export interface ServiceIconProps extends React.SVGAttributes<SVGSVGElement> {
  name: ServiceIconName;
  disabled?: boolean;
  size?: number | string;
}

const ServiceIcon = React.forwardRef<SVGSVGElement, ServiceIconProps>(
  ({ name, disabled = false, size = 32, className, ...props }, ref) => {
    const iconPrimary = disabled ? 'var(--color-icon-disabled, #9E9E9E)' : 'var(--color-icon-primary, #5534e1)';
    const iconPrimaryLight = disabled ? 'var(--color-icon-disabled, #9E9E9E)' : 'var(--color-icon-primary-light, #785fe7)';
    const iconSecondary = disabled ? 'var(--color-icon-disabled, #9E9E9E)' : 'var(--color-icon-secondary, #23d35e)';
    const iconWhite = 'var(--color-icon-white, #ffffff)';

    const renderIcon = () => {
      switch (name) {
        // 시설관리 - Purple building with windows + green square with checkmark
        case 'facility':
          return (
            <>
              {/* Purple building */}
              <rect x="3" y="3" width="19" height="21" rx="2" fill={iconPrimary} />
              {/* Windows */}
              <rect x="6" y="7" width="4" height="4" rx="0.8" fill={iconWhite} />
              <rect x="13" y="7" width="4" height="4" rx="0.8" fill={iconWhite} />
              <rect x="6" y="14" width="4" height="4" rx="0.8" fill={iconWhite} />
              <rect x="13" y="14" width="4" height="4" rx="0.8" fill={iconWhite} />
              {/* Green square with checkmark */}
              <rect x="13" y="13" width="16" height="16" rx="2" fill={iconSecondary} />
              <path
                d="M17 21l3 3 6-6"
                stroke={iconWhite}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </>
          );

        // CS 통화 관리 - Purple speech bubble + green square with phone
        case 'call':
          return (
            <>
              {/* Purple speech bubble */}
              <path
                d="M4 5c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2h-5l-4 4v-4H6c-1.1 0-2-.9-2-2V5z"
                fill={iconPrimary}
              />
              {/* Green square */}
              <rect x="13" y="13" width="16" height="16" rx="2" fill={iconSecondary} />
              {/* Phone icon */}
              <path
                d="M18 17v8M18 17c0-1 1-2 3-2s3 1 3 2M18 25c0 1 1 2 3 2s3-1 3-2"
                stroke={iconWhite}
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="21" cy="21" r="1.5" fill={iconWhite} />
            </>
          );

        // 장기수선 - Green checklist + purple tools section
        case 'maintenance':
          return (
            <>
              {/* Green checklist background */}
              <rect x="3" y="3" width="18" height="22" rx="2" fill={iconSecondary} />
              {/* Checkbox areas */}
              <rect x="6" y="7" width="4" height="4" rx="0.8" fill={iconWhite} />
              <rect x="6" y="14" width="4" height="4" rx="0.8" fill={iconWhite} />
              {/* Checkmark */}
              <path
                d="M7 9l1.5 1.5 3-3"
                stroke={iconPrimary}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              {/* Lines */}
              <rect x="12" y="8" width="6" height="2" rx="1" fill={iconWhite} />
              <rect x="12" y="15" width="6" height="2" rx="1" fill={iconWhite} />
              {/* Purple tool section */}
              <rect x="11" y="13" width="18" height="16" rx="2" fill={iconPrimary} />
              {/* Tool icons */}
              <rect x="14" y="17" width="4" height="4" rx="0.8" fill={iconWhite} />
              <rect x="21" y="17" width="4" height="4" rx="0.8" fill={iconWhite} />
              <rect x="14" y="23" width="11" height="2" rx="1" fill={iconWhite} />
            </>
          );

        // 회계관리 - Purple document + green calculator
        case 'accounting':
          return (
            <>
              {/* Purple document */}
              <rect x="3" y="3" width="16" height="21" rx="2" fill={iconPrimary} />
              <rect x="6" y="8" width="10" height="2" rx="1" fill={iconWhite} />
              <rect x="6" y="13" width="5" height="2" rx="1" fill={iconWhite} />
              {/* Green calculator */}
              <rect x="13" y="13" width="16" height="16" rx="2" fill={iconSecondary} />
              {/* Calculator screen */}
              <rect x="16" y="16" width="10" height="4" rx="0.8" fill={iconWhite} />
              {/* Calculator buttons */}
              <rect x="16" y="22" width="3.5" height="2" rx="0.5" fill={iconWhite} />
              <rect x="21" y="22" width="3.5" height="2" rx="0.5" fill={iconWhite} />
              <rect x="16" y="25.5" width="3.5" height="2" rx="0.5" fill={iconWhite} />
              <rect x="21" y="25.5" width="3.5" height="2" rx="0.5" fill={iconWhite} />
            </>
          );

        // 스마트단지관리 - Purple building + green wifi signal
        case 'smart-complex':
          return (
            <>
              {/* Purple building */}
              <rect x="7" y="6" width="18" height="22" rx="2" fill={iconPrimary} />
              {/* Windows grid */}
              <rect x="10" y="10" width="3" height="3" rx="0.5" fill={iconWhite} />
              <rect x="15" y="10" width="3" height="3" rx="0.5" fill={iconWhite} />
              <rect x="20" y="10" width="3" height="3" rx="0.5" fill={iconWhite} />
              <rect x="10" y="16" width="3" height="3" rx="0.5" fill={iconWhite} />
              <rect x="15" y="16" width="3" height="3" rx="0.5" fill={iconWhite} />
              <rect x="20" y="16" width="3" height="3" rx="0.5" fill={iconWhite} />
              <rect x="10" y="22" width="3" height="3" rx="0.5" fill={iconWhite} />
              <rect x="15" y="22" width="3" height="3" rx="0.5" fill={iconWhite} />
              <rect x="20" y="22" width="3" height="3" rx="0.5" fill={iconWhite} />
              {/* Green house with wifi */}
              <path d="M3 16l6-6 6 6v10H3V16z" fill={iconSecondary} />
              {/* Wifi signal */}
              <path
                d="M6 21c1.5-1.5 4.5-1.5 6 0M7.5 19c1-1 3-1 4 0M9 17.5v0"
                stroke={iconWhite}
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="9" cy="23" r="1" fill={iconWhite} />
            </>
          );

        // 통합민원/Q&A - Purple speech bubble with lines + green question mark circle
        case 'qa':
          return (
            <>
              {/* Purple speech bubble */}
              <rect x="4" y="4" width="21" height="16" rx="2" fill={iconPrimary} />
              <path d="M6 20l4 4v-4H6z" fill={iconPrimary} />
              {/* Lines in bubble */}
              <rect x="8" y="9" width="14" height="2" rx="1" fill={iconWhite} />
              <rect x="8" y="14" width="8" height="2" rx="1" fill={iconWhite} />
              {/* Green question mark circle */}
              <circle cx="21" cy="21" r="8" fill={iconSecondary} />
              <text
                x="21"
                y="25"
                textAnchor="middle"
                fontSize="11"
                fontWeight="bold"
                fill={iconWhite}
                fontFamily="Arial, sans-serif"
              >
                ?
              </text>
            </>
          );

        // 업무관리 - Purple checklist + green gear
        case 'workflow':
          return (
            <>
              {/* Purple checklist */}
              <rect x="4" y="4" width="16" height="21" rx="2" fill={iconPrimary} />
              {/* Checkbox */}
              <rect x="7" y="8" width="4" height="4" rx="0.8" fill={iconWhite} />
              <rect x="7" y="15" width="4" height="4" rx="0.8" fill={iconWhite} />
              {/* Checkmark */}
              <path
                d="M8 10l1.5 1.5 3-3"
                stroke={iconSecondary}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              {/* Lines */}
              <rect x="13" y="9" width="4" height="2" rx="1" fill={iconWhite} />
              <rect x="13" y="16" width="4" height="2" rx="1" fill={iconWhite} />
              {/* Green gear */}
              <circle cx="21" cy="21" r="8" fill={iconSecondary} />
              <circle cx="21" cy="21" r="4" stroke={iconWhite} strokeWidth="2" fill="none" />
              <path
                d="M21 15v2M21 25v2M15 21h2M25 21h2M16.8 16.8l1.4 1.4M23.8 23.8l1.4 1.4M16.8 25.2l1.4-1.4M23.8 18.2l1.4-1.4"
                stroke={iconWhite}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </>
          );

        // 주차관리 - Purple P sign + green arrow
        case 'parking':
          return (
            <>
              {/* Purple P sign background */}
              <rect x="4" y="4" width="18" height="18" rx="3" fill={iconPrimary} />
              <text
                x="13"
                y="18"
                textAnchor="middle"
                fontSize="14"
                fontWeight="bold"
                fill={iconWhite}
                fontFamily="Arial, sans-serif"
              >
                P
              </text>
              {/* Green arrow circle */}
              <circle cx="21" cy="21" r="8" fill={iconSecondary} />
              {/* Arrow pointing right */}
              <path
                d="M17 21h8M22 18l3 3-3 3"
                stroke={iconWhite}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </>
          );

        // SMS/알림톡 - Purple speech bubble + green notification bell
        case 'messaging':
          return (
            <>
              {/* Purple speech bubble */}
              <rect x="4" y="4" width="21" height="16" rx="2" fill={iconPrimary} />
              <path d="M6 20l4 4v-4H6z" fill={iconPrimary} />
              {/* Lines */}
              <rect x="8" y="9" width="14" height="2" rx="1" fill={iconWhite} />
              <rect x="8" y="14" width="8" height="2" rx="1" fill={iconWhite} />
              {/* Green bell circle */}
              <circle cx="21" cy="21" r="8" fill={iconSecondary} />
              {/* Bell icon */}
              <path
                d="M21 15v1M18 20c0-1.7 1.3-3 3-3s3 1.3 3 3v2H18v-2z"
                stroke={iconWhite}
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
              <rect x="17" y="22" width="8" height="2" rx="1" fill={iconWhite} />
              <circle cx="21" cy="26" r="1.2" fill={iconWhite} />
            </>
          );

        // 세무관리 - Green TAX card + purple element
        case 'tax':
          return (
            <>
              {/* Purple calculator background */}
              <rect x="11" y="3" width="18" height="21" rx="2" fill={iconPrimary} />
              {/* Calculator screen */}
              <rect x="14" y="6" width="12" height="5" rx="0.8" fill={iconWhite} />
              {/* Calculator buttons */}
              <rect x="14" y="13" width="4" height="2" rx="0.5" fill={iconWhite} />
              <rect x="20" y="13" width="4" height="2" rx="0.5" fill={iconWhite} />
              <rect x="14" y="17" width="4" height="2" rx="0.5" fill={iconWhite} />
              <rect x="20" y="17" width="4" height="2" rx="0.5" fill={iconWhite} />
              {/* Green TAX card */}
              <rect x="3" y="13" width="16" height="16" rx="2" fill={iconSecondary} />
              <text
                x="11"
                y="24"
                textAnchor="middle"
                fontSize="8"
                fontWeight="bold"
                fill={iconWhite}
                fontFamily="Arial, sans-serif"
              >
                TAX
              </text>
            </>
          );

        // 전자투표 - Purple browser window + green voting boxes
        case 'vote':
          return (
            <>
              {/* Purple browser window */}
              <rect x="7" y="3" width="22" height="17" rx="2" fill={iconPrimary} />
              {/* Browser header */}
              <rect x="7" y="3" width="22" height="5" rx="2" fill={iconPrimaryLight} />
              <circle cx="10" cy="5.5" r="1" fill={iconWhite} />
              <circle cx="13.5" cy="5.5" r="1" fill={iconWhite} />
              <circle cx="17" cy="5.5" r="1" fill={iconWhite} />
              {/* Green voting section */}
              <rect x="3" y="13" width="22" height="16" rx="2" fill={iconSecondary} />
              {/* Voting boxes */}
              <rect x="6" y="17" width="6" height="6" rx="1" fill={iconWhite} />
              <rect x="15" y="17" width="6" height="6" rx="1" fill={iconWhite} />
              {/* Checkmark in first box */}
              <path
                d="M7.5 20l1.5 1.5 3-3"
                stroke={iconPrimary}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </>
          );

        // 급여/연말정산 - Purple calendar + green won symbol
        case 'payroll':
          return (
            <>
              {/* Purple calendar */}
              <rect x="4" y="6" width="20" height="16" rx="2" fill={iconPrimary} />
              {/* Calendar header */}
              <rect x="4" y="6" width="20" height="5" fill={iconPrimaryLight} />
              {/* Calendar pins */}
              <rect x="9" y="4" width="2" height="4" rx="1" fill={iconPrimary} />
              <rect x="17" y="4" width="2" height="4" rx="1" fill={iconPrimary} />
              {/* Calendar grid lines */}
              <rect x="7" y="14" width="14" height="1" fill={iconWhite} opacity="0.5" />
              <rect x="7" y="17" width="14" height="1" fill={iconWhite} opacity="0.5" />
              {/* Green won symbol circle */}
              <circle cx="21" cy="21" r="8" fill={iconSecondary} />
              <text
                x="21"
                y="25"
                textAnchor="middle"
                fontSize="10"
                fontWeight="bold"
                fill={iconWhite}
                fontFamily="Arial, sans-serif"
              >
                ₩
              </text>
            </>
          );

        // 음성방송 - Purple speech bubble + green microphone
        case 'voice':
          return (
            <>
              {/* Purple speech bubble */}
              <path
                d="M4 5c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2h-5l-4 4v-4H6c-1.1 0-2-.9-2-2V5z"
                fill={iconPrimary}
              />
              {/* Sound waves */}
              <rect x="8" y="8" width="8" height="2" rx="1" fill={iconWhite} />
              <rect x="8" y="12" width="5" height="2" rx="1" fill={iconWhite} />
              {/* Green microphone circle */}
              <circle cx="21" cy="21" r="8" fill={iconSecondary} />
              {/* Microphone */}
              <rect x="19" y="16" width="4" height="6" rx="2" fill={iconWhite} />
              <path
                d="M17 22c0 2.2 1.8 4 4 4s4-1.8 4-4"
                stroke={iconWhite}
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M21 26v2"
                stroke={iconWhite}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </>
          );

        // 통합공지 - Purple browser window + green list
        case 'notice':
          return (
            <>
              {/* Purple browser window */}
              <rect x="7" y="3" width="22" height="17" rx="2" fill={iconPrimary} />
              {/* Browser header */}
              <rect x="7" y="3" width="22" height="5" rx="2" fill={iconPrimaryLight} />
              <circle cx="10" cy="5.5" r="1" fill={iconWhite} />
              <circle cx="13.5" cy="5.5" r="1" fill={iconWhite} />
              <circle cx="17" cy="5.5" r="1" fill={iconWhite} />
              {/* Green notice list */}
              <rect x="3" y="13" width="22" height="16" rx="2" fill={iconSecondary} />
              {/* List lines */}
              <rect x="6" y="17" width="16" height="2" rx="1" fill={iconWhite} />
              <rect x="6" y="21" width="12" height="2" rx="1" fill={iconWhite} />
              <rect x="6" y="25" width="14" height="2" rx="1" fill={iconWhite} />
            </>
          );

        default:
          return null;
      }
    };

    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        width={size}
        height={size}
        className={cn('shrink-0', className)}
        role="img"
        aria-label={`${name} service icon`}
        {...props}
      >
        {renderIcon()}
      </svg>
    );
  }
);

ServiceIcon.displayName = 'ServiceIcon';

export { ServiceIcon };

// Service Icon metadata for documentation
export const serviceIconMeta: Record<
  ServiceIconName,
  { label: string; description: string }
> = {
  facility: { label: '시설관리', description: 'Facility Management' },
  call: { label: 'CS 통화 관리', description: 'Customer Service Call' },
  maintenance: { label: '장기수선', description: 'Long-term Maintenance' },
  accounting: { label: '회계관리', description: 'Accounting Management' },
  'smart-complex': { label: '스마트단지관리', description: 'Smart Complex Management' },
  qa: { label: '통합민원/Q&A', description: 'Integrated QA' },
  workflow: { label: '업무관리', description: 'Workflow Management' },
  parking: { label: '주차관리', description: 'Parking Management' },
  messaging: { label: 'SMS/알림톡', description: 'SMS / Notification' },
  tax: { label: '세무관리', description: 'Tax Management' },
  vote: { label: '전자투표', description: 'Electronic Voting' },
  payroll: { label: '급여/연말정산', description: 'Payroll / Year-end Settlement' },
  voice: { label: '음성방송', description: 'Voice Broadcasting' },
  notice: { label: '통합공지', description: 'Integrated Notice' },
};
