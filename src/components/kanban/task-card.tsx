'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Task } from '@/types/app.types'
import { PriorityBadge } from '@/components/ui/priority-badge'
import { GripVertical, Calendar } from 'lucide-react'

export function TaskCard({ task }: { task: Task }) {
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
    transition,
    transform: CSS.Translate.toString(transform),
  }

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="opacity-30 bg-gray-100 dark:bg-gray-800 h-[100px] rounded-xl border-2 border-dashed border-primary/20"
      />
    )
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-card text-card-foreground p-4 rounded-xl shadow-sm border border-border group hover:border-primary/30 transition-all duration-200 cursor-grab active:cursor-grabbing"
    >
      <div className="flex justify-between items-start mb-2">
        <PriorityBadge priority={task.priority} />
        <div {...attributes} {...listeners} className="opacity-0 group-hover:opacity-100 transition-opacity">
          <GripVertical className="h-4 w-4 text-gray-400" />
        </div>
      </div>
      <h4 className="font-semibold text-sm leading-tight mb-1">{task.title}</h4>
      {task.description && (
        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">
          {task.description}
        </p>
      )}
      {task.dueDate && (
        <div className="flex items-center text-[10px] text-gray-400 font-medium">
          <Calendar className="h-3 w-3 mr-1" />
          {new Date(task.dueDate).toLocaleDateString()}
        </div>
      )}
    </div>
  )
}
