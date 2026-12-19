import type { ReactNode } from 'react'

type ContainerProps = {
  children: ReactNode
  className?: string
  id?: string
}

export default function Container({
  children,
  className = '',
  id,
}: ContainerProps) {
  return (
    <div
      id={id}
      className={`container ${className}`.trim()}
    >
      {children}
    </div>
  )
}