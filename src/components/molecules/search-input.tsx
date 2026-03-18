'use client'

import { Input } from '@/components/ui/input'
import { Search, X } from 'lucide-react'
import { useState, useCallback } from 'react'

interface SearchInputProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  className?: string
}

export function SearchInput({
  placeholder = 'Search...',
  value: externalValue,
  onChange,
  className,
}: SearchInputProps) {
  const [internalValue, setInternalValue] = useState('')
  const value = externalValue ?? internalValue

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value
      setInternalValue(newValue)
      onChange?.(newValue)
    },
    [onChange]
  )

  const handleClear = useCallback(() => {
    setInternalValue('')
    onChange?.('')
  }, [onChange])

  return (
    <div className={`relative ${className ?? ''}`}>
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        className="pl-9 pr-9"
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
