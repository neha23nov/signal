import { Search, X } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchInput({ value, onChange, placeholder }: SearchInputProps) {
  return (
    <div className="relative w-full sm:max-w-sm">
      <Search
        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-faint"
        strokeWidth={2}
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? "Search by username or name…"}
        aria-label="Search creators"
        className="w-full rounded-lg bg-surface border border-border pl-9 pr-9 py-2 text-sm text-ink placeholder:text-ink-faint focus:border-signal-border outline-none transition-[border-color,box-shadow] duration-200 focus:shadow-[0_0_0_3px_var(--color-signal-soft)]"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="animate-badge-pop absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center text-ink-faint hover:text-ink active:scale-90 transition-[color,transform] duration-150 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}