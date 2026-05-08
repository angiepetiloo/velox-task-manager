import { KanbanColumnSkeleton } from '@/components/ui/skeleton'

export default function BoardLoading() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      <header className="px-4 md:px-8 h-16 flex items-center border-b glass shrink-0">
        <div className="h-6 w-48 bg-gray-200 dark:bg-gray-800 animate-pulse rounded-md" />
      </header>
      <main className="flex-1 overflow-x-auto py-8 px-4 md:px-8">
        <div className="flex gap-6 min-w-full">
          <KanbanColumnSkeleton />
          <KanbanColumnSkeleton />
          <KanbanColumnSkeleton />
        </div>
      </main>
    </div>
  )
}
