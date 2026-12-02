import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { cn } from '@/lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
  iconPosition?: 'start' | 'end'
}

const variantClasses: Record<ButtonVariant, string> = {
  // The solid variants carry a hard bottom edge (`shadow-pop`) that the button presses down into.
  primary: 'bg-primary text-primary-foreground shadow-pop hover:bg-accent hover:text-accent-foreground active:translate-y-[3px] active:shadow-none',
  secondary: 'bg-accent text-accent-foreground shadow-pop hover:brightness-110 active:translate-y-[3px] active:shadow-none',
  outline: 'border-2 border-border-strong bg-surface text-ink hover:bg-surface-sunken active:translate-y-px',
  ghost: 'bg-transparent text-ink hover:bg-surface-sunken active:translate-y-px',
  danger: 'bg-error text-error-foreground shadow-pop hover:brightness-110 active:translate-y-[3px] active:shadow-none',
}

// md and lg meet the 44px touch-target guideline. sm is for dense, secondary actions: 36px under a mouse, but it
// grows to 44px on a touch screen (`pointer-coarse`), where a finger needs the room.
const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-sm gap-1.5 pointer-coarse:h-11',
  md: 'h-11 px-5 text-[0.95rem] gap-2',
  lg: 'h-13 px-7 text-base gap-2.5',
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'start',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        'inline-flex items-center justify-center rounded-md font-semibold transition-[background-color,filter,transform,box-shadow] duration-150',
        'disabled:pointer-events-none disabled:opacity-45',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {icon && iconPosition === 'start' ? icon : null}
      {children}
      {icon && iconPosition === 'end' ? icon : null}
    </button>
  )
}
