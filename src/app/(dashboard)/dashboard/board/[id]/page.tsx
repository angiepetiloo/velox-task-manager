import { getCachedBoardColumns } from '@/lib/data/columns'
import { getCachedColumnTasks } from '@/lib/data/tasks'
import { KanbanBoard } from '@/components/kanban/kanban-board'
import { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Column, Priority } from '@/types/app.types'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const supabase = await createClient()
  const { data: board } = await supabase
    .from('boards')
    .select('name')
    .eq('id', id)
    .single()

  return {
    title: `${board?.name || 'Board'} | Velox`,
    description: `Manage tasks for ${board?.name || 'your project'}.`,
  }
}

export default async function BoardDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const columnsData = await getCachedBoardColumns(user.id, id)()
  
  if (!columnsData || columnsData.length === 0) {
    // If no columns, check if board exists
    const { data: board } = await supabase.from('boards').select('id').eq('id', id).single()
    if (!board) notFound()
  }

  // Fetch tasks for each column using the cached function
  const columnsWithTasks: Column[] = await Promise.all(
    columnsData.map(async (col) => {
      const tasksData = await getCachedColumnTasks(user.id, col.id)()
      return {
        id: col.id,
        boardId: col.board_id,
        name: col.name,
        position: col.position,
        tasks: tasksData.map(t => ({
          id: t.id,
          columnId: t.column_id,
          title: t.title,
          description: t.description,
          priority: t.priority as Priority,
          dueDate: t.due_date,
          position: t.position
        }))
      }
    })
  )

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      <header className="px-4 md:px-8 h-16 flex items-center border-b glass shrink-0">
        <h1 className="text-xl font-bold tracking-tight">Board View</h1>
      </header>
      <main className="flex-1 overflow-hidden py-8">
        <KanbanBoard boardId={id} initialColumns={columnsWithTasks} />
      </main>
    </div>
  )
}
