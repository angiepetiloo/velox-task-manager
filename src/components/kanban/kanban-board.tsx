'use client'

import React, { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
  defaultDropAnimationSideEffects,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { Column, Task } from '@/types/app.types'
import { TaskCard } from './task-card'
import { KanbanColumn } from './kanban-column'
import { updateTaskPosition } from '@/app/actions/task.actions'

interface KanbanBoardProps {
  boardId: string;
  initialColumns: Column[];
}

export function KanbanBoard({ boardId, initialColumns }: KanbanBoardProps) {
  const [columns, setColumns] = useState(initialColumns)
  const [activeTask, setActiveTask] = useState<Task | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  function handleDragStart(event: DragStartEvent) {
    if (event.active.data.current?.type === 'Task') {
      setActiveTask(event.active.data.current.task)
    }
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event
    if (!over) return

    const activeId = active.id
    const overId = over.id

    if (activeId === overId) return

    const isActiveATask = active.data.current?.type === 'Task'
    const isOverATask = over.data.current?.type === 'Task'
    const isOverAColumn = over.data.current?.type === 'Column'

    if (!isActiveATask) return

    // Dropping a Task over another Task
    if (isActiveATask && isOverATask) {
      setColumns((cols) => {
        const activeColumn = cols.find((c) =>
          c.tasks.some((t) => t.id === activeId)
        )
        const overColumn = cols.find((c) =>
          c.tasks.some((t) => t.id === overId)
        )

        if (!activeColumn || !overColumn) return cols

        if (activeColumn !== overColumn) {
          const activeIndex = activeColumn.tasks.findIndex((t) => t.id === activeId)
          const overIndex = overColumn.tasks.findIndex((t) => t.id === overId)

          const newActiveTasks = [...activeColumn.tasks]
          const [movedTask] = newActiveTasks.splice(activeIndex, 1)
          movedTask.columnId = overColumn.id

          const newOverTasks = [...overColumn.tasks]
          newOverTasks.splice(overIndex, 0, movedTask)

          return cols.map((c) => {
            if (c.id === activeColumn.id) return { ...c, tasks: newActiveTasks }
            if (c.id === overColumn.id) return { ...c, tasks: newOverTasks }
            return c
          })
        }

        return cols
      })
    }

    // Dropping a Task over a Column
    if (isActiveATask && isOverAColumn) {
      setColumns((cols) => {
        const activeColumn = cols.find((c) =>
          c.tasks.some((t) => t.id === activeId)
        )
        const overColumn = cols.find((c) => c.id === overId)

        if (!activeColumn || !overColumn) return cols

        if (activeColumn !== overColumn) {
          const activeIndex = activeColumn.tasks.findIndex((t) => t.id === activeId)
          const newActiveTasks = [...activeColumn.tasks]
          const [movedTask] = newActiveTasks.splice(activeIndex, 1)
          movedTask.columnId = overColumn.id

          const newOverTasks = [...overColumn.tasks, movedTask]

          return cols.map((c) => {
            if (c.id === activeColumn.id) return { ...c, tasks: newActiveTasks }
            if (c.id === overColumn.id) return { ...c, tasks: newOverTasks }
            return c
          })
        }

        return cols
      })
    }
  }

  async function handleDragEnd(event: DragEndEvent) {
    setActiveTask(null)
    const { active, over } = event
    if (!over) return

    const activeId = active.id
    const overId = over.id

    const activeTaskData = active.data.current?.task as Task
    const overColumn = columns.find(c => c.id === overId || c.tasks.some(t => t.id === overId))

    if (activeTaskData && overColumn) {
      const taskIndex = overColumn.tasks.findIndex(t => t.id === activeId)
      // Sync with database (business logic handled by server action)
      await updateTaskPosition(activeTaskData.id, overColumn.id, taskIndex, boardId)
    }
  }

  return (
    <div className="h-full px-4 md:px-8">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex flex-col gap-4 md:flex-row md:gap-6 md:overflow-x-auto md:pb-4 scrollbar-hide">
          {columns.map((column) => (
            <KanbanColumn key={column.id} column={column} />
          ))}
        </div>

        <DragOverlay dropAnimation={{
          sideEffects: defaultDropAnimationSideEffects({
            styles: {
              active: {
                opacity: '0.5',
              },
            },
          }),
        }}>
          {activeTask ? <TaskCard task={activeTask} /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  )
}
