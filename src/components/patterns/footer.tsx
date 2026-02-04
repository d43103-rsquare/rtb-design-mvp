import * as React from 'react';
import { cn } from '@/lib/utils';

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  logo?: React.ReactNode;
  companyName?: string;
  companyInfo?: {
    address?: string;
    tel?: string;
    fax?: string;
    email?: string;
    businessNumber?: string;
  };
  sections?: FooterSection[];
  copyright?: string;
  bottomLinks?: FooterLink[];
  variant?: 'simple' | 'detailed';
}

const Footer = React.forwardRef<HTMLElement, FooterProps>(
  (
    {
      className,
      logo,
      companyName,
      companyInfo,
      sections,
      copyright,
      bottomLinks,
      variant = 'detailed',
      ...props
    },
    ref
  ) => {
    const currentYear = new Date().getFullYear();
    const defaultCopyright = copyright || `© ${currentYear} ${companyName || 'Company'}. All rights reserved.`;

    if (variant === 'simple') {
      return (
        <footer
          ref={ref}
          className={cn('border-t border-[var(--border)] bg-[var(--card)]', className)}
          {...props}
        >
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="flex items-center gap-4">
                {logo}
                {companyName && (
                  <span className="text-sm font-medium text-[var(--foreground)]">{companyName}</span>
                )}
              </div>
              {bottomLinks && (
                <nav className="flex gap-4">
                  {bottomLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              )}
              <p className="text-sm text-[var(--muted-foreground)]">{defaultCopyright}</p>
            </div>
          </div>
        </footer>
      );
    }

    return (
      <footer
        ref={ref}
        className={cn('border-t border-[var(--border)] bg-[var(--background)]', className)}
        {...props}
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            {/* Company Info */}
            <div className="lg:col-span-1">
              {logo && <div className="mb-4">{logo}</div>}
              {companyName && (
                <h3 className="mb-4 text-lg font-semibold text-[var(--foreground)]">{companyName}</h3>
              )}
              {companyInfo && (
                <div className="space-y-2 text-sm text-[var(--muted-foreground)]">
                  {companyInfo.address && <p>{companyInfo.address}</p>}
                  {companyInfo.tel && <p>TEL: {companyInfo.tel}</p>}
                  {companyInfo.fax && <p>FAX: {companyInfo.fax}</p>}
                  {companyInfo.email && <p>Email: {companyInfo.email}</p>}
                  {companyInfo.businessNumber && (
                    <p>사업자등록번호: {companyInfo.businessNumber}</p>
                  )}
                </div>
              )}
            </div>

            {/* Link Sections */}
            {sections && sections.length > 0 && (
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-3">
                {sections.map((section) => (
                  <div key={section.title}>
                    <h4 className="mb-4 text-sm font-semibold text-[var(--foreground)]">{section.title}</h4>
                    <ul className="space-y-2">
                      {section.links.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 border-t border-[var(--border)] pt-8">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-sm text-[var(--muted-foreground)]">{defaultCopyright}</p>
              {bottomLinks && (
                <nav className="flex flex-wrap justify-center gap-4">
                  {bottomLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              )}
            </div>
          </div>
        </div>
      </footer>
    );
  }
);
Footer.displayName = 'Footer';

export { Footer };
