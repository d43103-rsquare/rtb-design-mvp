import * as React from "react"
import CalendarToday from "@mui/icons-material/CalendarToday"
import ChevronLeft from "@mui/icons-material/ChevronLeft"
import ChevronRight from "@mui/icons-material/ChevronRight"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Button } from "./button"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"

/**
 * DatePicker Trigger Variants based on Modulor Design System
 *
 * Sizes:
 * - lg: 48px height (Large)
 * - default: 40px height (Medium)
 * - sm: 32px height (Small)
 */
const datePickerTriggerVariants = cva(
  "flex w-full items-center rounded-[var(--radius-md)] border bg-[var(--background)] text-left font-normal ring-offset-[var(--background)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        lg: "h-12 px-4 text-base",
        default: "h-10 px-3 text-sm",
        sm: "h-8 px-3 text-sm",
      },
      error: {
        true: "border-[var(--destructive)] focus:ring-[var(--destructive)]",
        false: "border-[var(--input)]",
      },
    },
    defaultVariants: {
      size: "default",
      error: false,
    },
  }
)

export interface DatePickerProps extends VariantProps<typeof datePickerTriggerVariants> {
  value?: Date
  onChange?: (date: Date | undefined) => void
  placeholder?: string
  disabled?: boolean
  className?: string
  minDate?: Date
  maxDate?: Date
}

const DAYS = ["일", "월", "화", "수", "목", "금", "토"]
const MONTHS = [
  "1월", "2월", "3월", "4월", "5월", "6월",
  "7월", "8월", "9월", "10월", "11월", "12월",
]

const DatePicker = React.forwardRef<HTMLButtonElement, DatePickerProps>(
  (
    {
      value,
      onChange,
      placeholder = "날짜 선택",
      disabled,
      className,
      minDate,
      maxDate,
      size,
      error,
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false)
    const [viewDate, setViewDate] = React.useState(value || new Date())

    const year = viewDate.getFullYear()
    const month = viewDate.getMonth()

    const firstDayOfMonth = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const daysInPrevMonth = new Date(year, month, 0).getDate()

    const prevMonth = () => {
      setViewDate(new Date(year, month - 1, 1))
    }

    const nextMonth = () => {
      setViewDate(new Date(year, month + 1, 1))
    }

    const isDateDisabled = (date: Date) => {
      if (minDate && date < minDate) return true
      if (maxDate && date > maxDate) return true
      return false
    }

    const isSameDay = (date1: Date, date2: Date) => {
      return (
        date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate()
      )
    }

    const isToday = (date: Date) => {
      return isSameDay(date, new Date())
    }

    const handleDateClick = (day: number) => {
      const selectedDate = new Date(year, month, day)
      if (!isDateDisabled(selectedDate)) {
        onChange?.(selectedDate)
        setOpen(false)
      }
    }

    const formatDate = (date: Date) => {
      return `${date.getFullYear()}. ${date.getMonth() + 1}. ${date.getDate()}.`
    }

    const renderCalendarDays = () => {
      const days = []

      // Previous month days
      for (let i = firstDayOfMonth - 1; i >= 0; i--) {
        const day = daysInPrevMonth - i
        days.push(
          <button
            key={`prev-${day}`}
            type="button"
            disabled
            className="h-9 w-9 text-center text-sm text-[var(--muted-foreground)] opacity-50"
          >
            {day}
          </button>
        )
      }

      // Current month days
      for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day)
        const isDisabled = isDateDisabled(date)
        const isSelected = value && isSameDay(date, value)
        const isTodayDate = isToday(date)

        days.push(
          <button
            key={day}
            type="button"
            disabled={isDisabled}
            onClick={() => handleDateClick(day)}
            className={cn(
              "h-9 w-9 rounded-[var(--radius-sm)] text-center text-sm transition-colors",
              "hover:bg-[var(--accent)] focus:bg-[var(--accent)]",
              isSelected && "bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary)]",
              isTodayDate && !isSelected && "border border-[var(--primary)]",
              isDisabled && "pointer-events-none opacity-50"
            )}
          >
            {day}
          </button>
        )
      }

      // Next month days
      const remainingDays = 42 - days.length
      for (let day = 1; day <= remainingDays; day++) {
        days.push(
          <button
            key={`next-${day}`}
            type="button"
            disabled
            className="h-9 w-9 text-center text-sm text-[var(--muted-foreground)] opacity-50"
          >
            {day}
          </button>
        )
      }

      return days
    }

    // Icon size based on component size
    const iconSize = size === "lg" ? "h-5 w-5" : "h-4 w-4"

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            ref={ref}
            type="button"
            disabled={disabled}
            className={cn(
              datePickerTriggerVariants({ size, error }),
              !value && "text-[var(--muted-foreground)]",
              className
            )}
          >
            <CalendarToday className={cn("mr-2", iconSize)} />
            {value ? formatDate(value) : placeholder}
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <div className="p-3">
            <div className="mb-2 flex items-center justify-between">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={prevMonth}
              >
                <ChevronLeft className="!h-4 !w-4" />
              </Button>
              <div className="text-sm font-medium">
                {year}년 {MONTHS[month]}
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={nextMonth}
              >
                <ChevronRight className="!h-4 !w-4" />
              </Button>
            </div>
            <div className="mb-1 grid grid-cols-7 gap-1">
              {DAYS.map((day) => (
                <div
                  key={day}
                  className="h-9 w-9 text-center text-xs font-medium text-[var(--muted-foreground)]"
                >
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">{renderCalendarDays()}</div>
          </div>
        </PopoverContent>
      </Popover>
    )
  }
)
DatePicker.displayName = "DatePicker"

export { DatePicker, datePickerTriggerVariants }
