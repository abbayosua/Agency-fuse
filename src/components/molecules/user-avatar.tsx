'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { PresenceDot } from '@/components/atoms'
import { cva, type VariantProps } from 'class-variance-authority'

const avatarSizeVariants = cva('', {
  variants: {
    size: {
      sm: 'h-8 w-8',
      md: 'h-10 w-10',
      lg: 'h-12 w-12',
      xl: 'h-16 w-16',
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

interface UserAvatarProps extends VariantProps<typeof avatarSizeVariants> {
  name?: string | null
  email?: string
  avatarUrl?: string | null
  showPresence?: boolean
  presenceStatus?: 'online' | 'offline' | 'away' | 'busy'
  className?: string
}

export function UserAvatar({
  name,
  email,
  avatarUrl,
  size,
  showPresence = false,
  presenceStatus = 'offline',
  className,
}: UserAvatarProps) {
  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : email
      ? email[0].toUpperCase()
      : '?'

  return (
    <div className="relative inline-block">
      <Avatar className={`${avatarSizeVariants({ size })} ${className ?? ''}`}>
        <AvatarImage src={avatarUrl ?? undefined} alt={name ?? 'User'} />
        <AvatarFallback className="text-sm font-medium">
          {initials}
        </AvatarFallback>
      </Avatar>
      {showPresence && <PresenceDot status={presenceStatus} />}
    </div>
  )
}
