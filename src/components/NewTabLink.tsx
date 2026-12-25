import type { ComponentProps } from 'react'

export function NewTabLink({ 'aria-describedby': description, ...props }: ComponentProps<'a'>) {
  return (
    <a
      {...props}
      target="_blank"
      rel="noopener noreferrer"
      aria-describedby={description ? `${description} new-tab` : 'new-tab'}
    />
  )
}
