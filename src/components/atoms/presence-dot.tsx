'use client'

import { cva, type VariantProps } from 'class-variance-authority'

const presenceVariants = cva(
  'absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white dark:border-gray-900',
  {
    variants: {
      status: {
        online: 'bg-green-500',
        offline: 'bg-gray-400',
        away: 'bg-amber-500',
        busy: 'bg-red-500',
      },
    },
    defaultVariants: {
      status: 'offline',
    },
  }
)

interface PresenceDotProps extends VariantProps<typeof presenceVariants> {
  className?: string
}

export function PresenceDot({ status, className }: PresenceDotProps) {
  return <span className={presenceVariants({ status, className })} />
}
