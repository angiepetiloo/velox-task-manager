'use client'

import { Column, Task } from '@/types/app.types'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
  defaultDropAnimationSideEffects,
} from '@dnd-kit/core'
import { arrayMove, SortableContext, horizontalListSortingStrategy } from '@dnd-kit/sortable'
import { useState, useMemo } from 'react'
import { KanbanColumn } from './kanban-column'
import { KanbanTask } from './kanban-task'
import { createPortal } from 'react-dom'

interface KanbanBoardProps {
  initialColumns: Column[]
}

export function KanbanBoard({ initialColumns }: KanbanBoardProps) {
  const [columns, setColumns] = useState<Column[]>(initialColumns)
  const [activeColumn, setActiveColumn] = useState<Column | null>(null)
  const [activeTask, setActiveTask] = useState<Task | null>(null)

  const columnIds = useMemo(() => columns.map((col) => col.id), [columns])

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  )

  function onDragStart(event: DragStartEvent) {
    if (event.active.data.current?.type === 'Column') {
      setActiveColumn(event.active.data.current.column)
      return
    }

    if (event.active.data.current?.type === 'Task') {
      setActiveTask(event.active.data.current.task)
      return
    }
  }

  function onDragOver(event: DragOverEvent) {
    const { active, over } = event
    if (!over) return

    const activeId = active.id
    const overId = over.id

    if (activeId === overId) return

    const isActiveATask = active.data.current?.type === 'Task'
    const isOverATask = over.data.current?.type === 'Task'

    if (!isActiveATask) return

    // Dropping a Task over another Task
    if (isActiveATask && isOverATask) {
      setColumns((columns) => {
        const activeColumnIndex = columns.findIndex((col) =>
          col.tasks.some((t) => t.id === activeId)
        )
        const overColumnIndex = columns.findIndex((col) =>
          col.tasks.some((t) => t.id === overId)
        )

        if (activeColumnIndex === -1 || overColumnIndex === -1) return columns

        const newColumns = [...columns]
        const activeTasks = [...newColumns[activeColumnIndex].tasks]
        const overTasks = [...newColumns[overColumnIndex].tasks]

        const activeTaskIndex = activeTasks.findIndex((t) => t.id === activeId)
        const overTaskIndex = overTasks.findIndex((t) => t.id === overId)

        if (activeColumnIndex === overColumnIndex) {
          newColumns[activeColumnIndex].tasks = arrayMove(activeTasks, activeTaskIndex, overTaskIndex)
        } else {
          const [movedTask] = activeTasks.splice(activeTaskIndex, 1)
          movedTask.columnId = columns[overColumnIndex].id
          overTasks.splice(overTaskIndex, 0, movedTask)
          newColumns[activeColumnIndex].tasks = activeTasks
          newColumns[overColumnIndex].tasks = overTasks
        }

        return newColumns
      })
    }

    // Dropping a Task over a Column
    const isOverAColumn = over.data.current?.type === 'Column'
    if (isActiveATask && isOverAColumn) {
      setColumns((columns) => {
        const activeColumnIndex = columns.findIndex((col) =>
          col.tasks.some((t) => t.id === activeId)
        )
        const overColumnIndex = columns.findIndex((col) => col.id === overId)

        if (activeColumnIndex === -1 || overColumnIndex === -1) return columns
        if (activeColumnIndex === overColumnIndex) return columns

        const newColumns = [...columns]
        const activeTasks = [...newColumns[activeColumnIndex].tasks]
        const overTasks = [...newColumns[overColumnIndex].tasks]

        const activeTaskIndex = activeTasks.findIndex((t) => t.id === activeId)
        const [movedTask] = activeTasks.splice(activeTaskIndex, 1)
        movedTask.columnId = columns[overColumnIndex].id
        overTasks.push(movedTask)

        newColumns[activeColumnIndex].tasks = activeTasks
        newColumns[overColumnIndex].tasks = overTasks

        return newColumns
      })
    }
  }

  function onDragEnd(event: DragEndEvent) {
    setActiveColumn(null)
    setActiveTask(null)

    const { active, over } = event
    if (!over) return

    const activeId = active.id
    const overId = over.id

    if (activeId === overId) return

    const isActiveAColumn = active.data.current?.type === 'Column'
    if (!isActiveAColumn) return

    setColumns((columns) => {
      const activeColumnIndex = columns.findIndex((col) => col.id === activeId)
      const overColumnIndex = columns.findIndex((col) => col.id === overId)

      return arrayMove(columns, activeColumnIndex, overColumnIndex)
    })
  }

  return (
    <div className="flex h-full w-full overflow-x-auto px-4 md:px-8 pb-8 custom-scrollbar">
      <DndContext
        sensors={sensors}
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDragEnd={onDragEnd}
      >
        <div className="flex gap-6 items-start min-w-full">
          <SortableContext items={columnIds} strategy={horizontalListSortingStrategy}>
            {columns.map((col) => (
              <KanbanColumn key={col.id} column={col} />
            ))}
          </SortableContext>

          <button className="flex items-center gap-2 min-w-[320px] h-12 px-4 rounded-2xl border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 text-gray-400 hover:text-primary transition-all font-semibold text-sm">
            <span>+ Add Column</span>
          </button>
        </div>

        {typeof document !== 'undefined' &&
          createPortal(
            <DragOverlay
              dropAnimation={{
                sideEffects: defaultDropAnimationSideEffects({
                  styles: {
                    active: {
                      opacity: '0.5',
                    },
                  },
                }),
              }}
            >
              {activeColumn && <KanbanColumn column={activeColumn} />}
              {activeTask && <KanbanTask task={activeTask} />}
            </DragOverlay>,
            document.body
          )}
      </DndContext>
    </div>
  )
}
