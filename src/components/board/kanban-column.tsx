'use client'

import { Column } from '@/types/app.types'
import { useSortable, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { KanbanTask } from './kanban-task'
import { Plus, MoreHorizontal } from 'lucide-react'
import { useMemo } from 'react'

export function KanbanColumn({ column }: { column: Column }) {
  const taskIds = useMemo(() => column.tasks.map(t => t.id), [column.tasks])

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: column.id,
    data: {
      type: 'Column',
      column,
    },
  })

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  }

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="opacity-30 bg-card/50 border-2 border-primary rounded-2xl w-[320px] h-[600px] shrink-0"
      />
    )
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex flex-col w-[320px] max-h-[calc(100vh-200px)] bg-gray-50/50 dark:bg-gray-900/50 rounded-2xl border border-border shrink-0 overflow-hidden"
    >
      <div
        {...attributes}
        {...listeners}
        className="p-4 flex items-center justify-between shrink-0 cursor-grab active:cursor-grabbing border-b border-border/50 bg-card"
      >
        <div className="flex items-center gap-2">
          <h2 className="font-bold text-sm tracking-tight">{column.name}</h2>
          <span className="bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-full text-[10px] font-bold">
            {column.tasks.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-foreground">
            <Plus className="h-4 w-4" />
          </button>
          <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-foreground">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        <div className="flex flex-col gap-3">
          <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
            {column.tasks.map((task) => (
              <KanbanTask key={task.id} task={task} />
            ))}
          </SortableContext>
        </div>
      </div>
    </div>
  )
}
