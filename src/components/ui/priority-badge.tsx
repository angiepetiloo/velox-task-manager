import { Priority } from '@/types/app.types'
import { clsx } from 'clsx'

export function PriorityBadge({ priority }: { priority: Priority }) {
  const styles = {
    low: 'bg-green-100 text-green-700 border-green-200',
    medium: 'bg-amber-100 text-amber-700 border-amber-200',
    high: 'bg-red-100 text-red-700 border-red-200',
  }

  return (
    <span className={clsx(
      'px-2 py-0.5 rounded-full text-xs font-medium border capitalize transition-colors duration-200',
      styles[priority]
    )}>
      {priority}
    </span>
  )
}
