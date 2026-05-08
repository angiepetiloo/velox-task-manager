import { getCachedUserBoards } from '@/lib/data/boards'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Plus, Layout as LayoutIcon } from 'lucide-react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dashboard | Velox',
  description: 'Manage your projects and boards in one place.',
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) redirect('/login')

  // Using the cached data function
  const boards = await getCachedUserBoards(user.id)()

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Boards</h1>
          <p className="text-gray-500 dark:text-gray-400">Select a project to get started.</p>
        </div>
        <button className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
          <Plus className="mr-2 h-4 w-4" /> New Board
        </button>
      </div>

      {boards.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-border rounded-3xl bg-card/30">
          <LayoutIcon className="h-12 w-12 text-gray-300 mb-4" />
          <h2 className="text-xl font-semibold mb-2">No boards found</h2>
          <p className="text-gray-500 mb-6 text-center max-w-xs">Create your first board to start organizing your tasks efficiently.</p>
          <button className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground shadow hover:opacity-90 transition-opacity">
            Create First Board
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {boards.map((board) => (
            <Link 
              key={board.id} 
              href={`/dashboard/board/${board.id}`}
              className="group p-6 bg-card border border-border rounded-2xl shadow-sm hover:border-primary/30 hover:shadow-md transition-all duration-200"
            >
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{board.name}</h3>
              <div className="flex items-center text-xs text-gray-400">
                <LayoutIcon className="h-3 w-3 mr-1" />
                <span>Board</span>
                <span className="mx-2">•</span>
                <span>Created {new Date(board.created_at || '').toLocaleDateString()}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
