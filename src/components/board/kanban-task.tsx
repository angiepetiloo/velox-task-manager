'use client'

import { Task } from '@/types/app.types'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { PriorityBadge } from '@/components/ui/priority-badge'
import { Calendar } from 'lucide-react'

export function KanbanTask({ task }: { task: Task }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: 'Task',
      task,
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
        className="opacity-30 bg-background border-2 border-primary rounded-xl p-4 h-[120px] shrink-0"
      />
    )
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-card hover:bg-card/80 border border-border p-4 rounded-xl shadow-sm cursor-grab active:cursor-grabbing group transition-all duration-200"
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-sm leading-tight group-hover:text-primary transition-colors">
            {task.title}
          </h3>
          <PriorityBadge priority={task.priority} />
        </div>
        
        {task.description && (
          <p className="text-xs text-gray-500 line-clamp-2">
            {task.description}
          </p>
        )}
        
        {task.dueDate && (
          <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-medium">
            <Calendar className="h-3 w-3" />
            <span>{new Date(task.dueDate).toLocaleDateString()}</span>
          </div>
        )}
      </div>
    </div>
  )
}
