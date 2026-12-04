import { Search } from 'lucide-react'

interface SearchBoxProps {
  placeholder: string
}

export function SearchBox({ placeholder }: SearchBoxProps) {
  return (
    <label className="flex h-control-md w-70 items-center gap-2 rounded-md border border-line-input bg-surface px-2.5 text-fg-muted focus-within:shadow-focus">
      <Search className="size-4 shrink-0" aria-hidden />
      <input
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-fg-placeholder focus-visible:shadow-none"
      />
    </label>
  )
}
