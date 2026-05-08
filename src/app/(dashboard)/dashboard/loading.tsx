import { BoardCardSkeleton } from '@/components/ui/skeleton'

export default function DashboardLoading() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <div className="h-10 w-48 bg-gray-200 dark:bg-gray-800 animate-pulse rounded-md" />
        <div className="h-10 w-32 bg-gray-200 dark:bg-gray-800 animate-pulse rounded-md" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <BoardCardSkeleton />
        <BoardCardSkeleton />
        <BoardCardSkeleton />
      </div>
    </div>
  )
}
