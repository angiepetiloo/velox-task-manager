'use client'

import { useDroppable } from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { Column, Task } from '@/types/app.types'
import { TaskCard } from './task-card'
import { Plus } from 'lucide-react'

interface KanbanColumnProps {
  column: Column;
}

export function KanbanColumn({ column }: KanbanColumnProps) {
  const { setNodeRef } = useDroppable({
    id: column.id,
    data: {
      type: 'Column',
      column,
    },
  })

  return (
    <div
      ref={setNodeRef}
      className="flex flex-col w-full md:w-72 md:flex-shrink-0 bg-card/40 rounded-2xl border border-border p-4 h-fit max-h-[calc(100vh-200px)]"
    >
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="font-bold text-sm uppercase tracking-wider text-gray-400">
          {column.name}
          <span className="ml-2 text-xs font-normal bg-background px-2 py-0.5 rounded-full border border-border">
            {column.tasks.length}
          </span>
        </h3>
        <button className="p-1 hover:bg-background rounded-md transition-colors text-gray-400 hover:text-primary">
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-col gap-3 overflow-y-auto pr-1 custom-scrollbar min-h-[100px]">
        <SortableContext
          items={column.tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {column.tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </SortableContext>
        
        {column.tasks.length === 0 && (
          <div className="flex flex-col items-center justify-center py-10 border-2 border-dashed border-border rounded-xl">
            <p className="text-xs text-gray-400">Drop tasks here</p>
          </div>
        )}
      </div>
    </div>
  )
}
