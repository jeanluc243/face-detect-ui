import { cn } from '@/lib/utils'

function Card({ className, ...props }) {
  return (
    <div
      data-slot="card"
      className={cn(
        'rounded-xl border border-zinc-200 bg-white text-zinc-950 shadow-sm',
        className,
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }) {
  return <div data-slot="card-content" className={cn('p-6', className)} {...props} />
}

export { Card, CardContent }
