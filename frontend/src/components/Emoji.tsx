import React from 'react'

type Props = {
  className?: string
  children?: React.ReactNode
}

export const Emoji = ({ className, children }: Props) => {
  return <span className={className}>{children}</span>
}
