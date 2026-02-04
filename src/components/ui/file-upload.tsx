import * as React from "react"
import CloudUpload from "@mui/icons-material/CloudUpload"
import Close from "@mui/icons-material/Close"
import InsertDriveFile from "@mui/icons-material/InsertDriveFile"
import { cn } from "@/lib/utils"
import { Button } from "./button"

export interface FileUploadProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange"> {
  value?: File | File[] | null
  onChange?: (files: File | File[] | null) => void
  onRemove?: (file: File) => void
  multiple?: boolean
  maxSize?: number // in bytes
  accept?: string
  error?: boolean
  helperText?: string
}

const FileUpload = React.forwardRef<HTMLInputElement, FileUploadProps>(
  (
    {
      className,
      value,
      onChange,
      onRemove,
      multiple = false,
      maxSize,
      accept,
      error,
      helperText,
      disabled,
      ...props
    },
    ref
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null)
    const [isDragging, setIsDragging] = React.useState(false)

    React.useImperativeHandle(ref, () => inputRef.current!)

    const files = React.useMemo(() => {
      if (!value) return []
      return Array.isArray(value) ? value : [value]
    }, [value])

    const handleFiles = (fileList: FileList | null) => {
      if (!fileList || !onChange) return

      const newFiles = Array.from(fileList)

      if (maxSize) {
        const validFiles = newFiles.filter((file) => file.size <= maxSize)
        if (validFiles.length !== newFiles.length) {
          console.warn("Some files exceed the maximum size limit")
        }
        if (multiple) {
          onChange([...files, ...validFiles])
        } else {
          onChange(validFiles[0] || null)
        }
      } else {
        if (multiple) {
          onChange([...files, ...newFiles])
        } else {
          onChange(newFiles[0] || null)
        }
      }
    }

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      if (!disabled) {
        handleFiles(e.dataTransfer.files)
      }
    }

    const handleRemove = (file: File) => {
      if (onRemove) {
        onRemove(file)
      } else if (onChange) {
        if (multiple) {
          onChange(files.filter((f) => f !== file))
        } else {
          onChange(null)
        }
      }
    }

    const formatFileSize = (bytes: number) => {
      if (bytes < 1024) return `${bytes} B`
      if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    }

    return (
      <div className={cn("w-full space-y-2", className)}>
        <div
          onDragOver={(e) => {
            e.preventDefault()
            if (!disabled) setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={cn(
            "relative flex min-h-[150px] cursor-pointer flex-col items-center justify-center rounded-[var(--radius-md)] border-2 border-dashed border-[var(--border)] bg-[var(--muted)]/30 p-6 transition-colors",
            isDragging && "border-[var(--primary)] bg-[var(--primary)]/5",
            error && "border-[var(--destructive)]",
            disabled && "cursor-not-allowed opacity-50"
          )}
          onClick={() => !disabled && inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            className="sr-only"
            multiple={multiple}
            accept={accept}
            disabled={disabled}
            onChange={(e) => handleFiles(e.target.files)}
            {...props}
          />
          <CloudUpload className="mb-2 !h-10 !w-10 text-[var(--muted-foreground)]" />
          <p className="mb-1 text-sm font-medium">
            클릭하거나 파일을 드래그하세요
          </p>
          <p className="text-xs text-[var(--muted-foreground)]">
            {accept ? `허용 형식: ${accept}` : "모든 파일 형식 허용"}
            {maxSize && ` (최대 ${formatFileSize(maxSize)})`}
          </p>
        </div>

        {helperText && (
          <p
            className={cn(
              "text-sm",
              error
                ? "text-[var(--destructive)]"
                : "text-[var(--muted-foreground)]"
            )}
          >
            {helperText}
          </p>
        )}

        {files.length > 0 && (
          <ul className="space-y-2">
            {files.map((file, index) => (
              <li
                key={`${file.name}-${index}`}
                className="flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] p-3"
              >
                <InsertDriveFile className="!h-5 !w-5 text-[var(--muted-foreground)]" />
                <div className="flex-1 overflow-hidden">
                  <p className="truncate text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {formatFileSize(file.size)}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleRemove(file)
                  }}
                >
                  <Close className="!h-4 !w-4" />
                  <span className="sr-only">Remove</span>
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }
)
FileUpload.displayName = "FileUpload"

export { FileUpload }
