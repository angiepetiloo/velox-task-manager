import { clsx } from 'clsx'

export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={clsx("animate-pulse bg-gray-200 dark:bg-gray-800 rounded-md", className)} />
  )
}

export function KanbanColumnSkeleton() {
  return (
    <div className="flex flex-col w-[300px] min-w-[300px] bg-card/50 rounded-2xl border border-border p-4 h-[600px]">
      <Skeleton className="h-6 w-3/4 mb-6" />
      <div className="flex flex-col gap-3">
        <Skeleton className="h-[100px] w-full" />
        <Skeleton className="h-[120px] w-full" />
        <Skeleton className="h-[80px] w-full" />
      </div>
    </div>
  )
}

export function BoardCardSkeleton() {
  return (
    <div className="p-6 bg-card border border-border rounded-2xl shadow-sm">
      <Skeleton className="h-6 w-1/2 mb-2" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  )
}
