import * as React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import Menu from '@mui/icons-material/Menu';
import Close from '@mui/icons-material/Close';
import Notifications from '@mui/icons-material/Notifications';
import Search from '@mui/icons-material/Search';
import Person from '@mui/icons-material/Person';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import Settings from '@mui/icons-material/Settings';
import Logout from '@mui/icons-material/Logout';

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
  children?: NavItem[];
}

export interface UserInfo {
  name: string;
  email?: string;
  avatar?: string;
  role?: string;
}

export interface HeaderNavigationProps extends React.HTMLAttributes<HTMLElement> {
  logo?: React.ReactNode;
  navItems?: NavItem[];
  user?: UserInfo;
  showSearch?: boolean;
  showNotifications?: boolean;
  notificationCount?: number;
  onSearch?: () => void;
  onNotificationClick?: () => void;
  onLogout?: () => void;
  onProfileClick?: () => void;
  onSettingsClick?: () => void;
}

const HeaderNavigation = React.forwardRef<HTMLElement, HeaderNavigationProps>(
  (
    {
      className,
      logo,
      navItems = [],
      user,
      showSearch = true,
      showNotifications = true,
      notificationCount = 0,
      onSearch,
      onNotificationClick,
      onLogout,
      onProfileClick,
      onSettingsClick,
      ...props
    },
    ref
  ) => {
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    return (
      <header
        ref={ref}
        className={cn('border-b border-[var(--border)] bg-[var(--card)]', className)}
        {...props}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              {logo && <div className="flex-shrink-0">{logo}</div>}
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex md:items-center md:gap-1">
              {navItems.map((item) =>
                item.children ? (
                  <DropdownMenu key={item.label}>
                    <DropdownMenuTrigger asChild>
                      <button
                        className={cn(
                          'flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                          item.active
                            ? 'bg-[var(--color-primary-50)] text-[var(--color-primary-700)]'
                            : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]'
                        )}
                      >
                        {item.label}
                        <KeyboardArrowDown className="h-4 w-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                      {item.children.map((child) => (
                        <DropdownMenuItem key={child.href} asChild>
                          <a href={child.href}>{child.label}</a>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <a
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                      item.active
                        ? 'bg-[var(--color-primary-50)] text-[var(--color-primary-700)]'
                        : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]'
                    )}
                  >
                    {item.label}
                  </a>
                )
              )}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2">
              {showSearch && (
                <Button variant="ghost" size="icon" onClick={onSearch} className="hidden sm:flex">
                  <Search className="h-5 w-5" />
                </Button>
              )}

              {showNotifications && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onNotificationClick}
                  className="relative hidden sm:flex"
                >
                  <Notifications className="h-5 w-5" />
                  {notificationCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-red-500)] text-[10px] font-medium text-white">
                      {notificationCount > 9 ? '9+' : notificationCount}
                    </span>
                  )}
                </Button>
              )}

              {/* User Menu */}
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-[var(--muted)]">
                      {user.avatar ? (
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="h-8 w-8 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary-100)] text-[var(--color-primary-700)]">
                          <Person className="h-4 w-4" />
                        </div>
                      )}
                      <div className="hidden text-left md:block">
                        <p className="text-sm font-medium text-[var(--foreground)]">{user.name}</p>
                        {user.role && <p className="text-xs text-[var(--muted-foreground)]">{user.role}</p>}
                      </div>
                      <KeyboardArrowDown className="hidden h-4 w-4 text-[var(--muted-foreground)] md:block" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="px-2 py-1.5">
                      <p className="text-sm font-medium">{user.name}</p>
                      {user.email && <p className="text-xs text-[var(--muted-foreground)]">{user.email}</p>}
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={onProfileClick}>
                      <Person className="mr-2 h-4 w-4" />
                      프로필
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={onSettingsClick}>
                      <Settings className="mr-2 h-4 w-4" />
                      설정
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={onLogout} className="text-[var(--destructive)]">
                      <Logout className="mr-2 h-4 w-4" />
                      로그아웃
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button size="sm">로그인</Button>
              )}

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t border-[var(--border)] md:hidden">
            <div className="space-y-1 px-4 py-3">
              {navItems.map((item) => (
                <React.Fragment key={item.label}>
                  <a
                    href={item.href}
                    className={cn(
                      'block rounded-md px-3 py-2 text-base font-medium',
                      item.active
                        ? 'bg-[var(--color-primary-50)] text-[var(--color-primary-700)]'
                        : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)]'
                    )}
                  >
                    {item.label}
                  </a>
                  {item.children?.map((child) => (
                    <a
                      key={child.href}
                      href={child.href}
                      className="block rounded-md py-2 pl-6 pr-3 text-sm text-[var(--muted-foreground)] hover:bg-[var(--muted)]"
                    >
                      {child.label}
                    </a>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </header>
    );
  }
);
HeaderNavigation.displayName = 'HeaderNavigation';

export { HeaderNavigation };
