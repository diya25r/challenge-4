"use client"

import { useState } from "react"
import { Check, Plus, Circle } from "lucide-react"
import { cn } from "@/lib/utils"

type Task = {
  id: string
  title: string
  completed: boolean
}

type Filter = "all" | "active" | "completed"

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTask, setNewTask] = useState("")
  const [filter, setFilter] = useState<Filter>("all")

  const addTask = () => {
    if (newTask.trim() === "") return
    setTasks([
      ...tasks,
      {
        id: crypto.randomUUID(),
        title: newTask.trim(),
        completed: false,
      },
    ])
    setNewTask("")
  }

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed
    if (filter === "completed") return task.completed
    return true
  })

  const activeCount = tasks.filter((t) => !t.completed).length

  return (
    <div className="w-full max-w-lg mx-auto">
      <header className="mb-8">
        <h1 className="text-2xl font-medium tracking-tight text-foreground">
          Tasks
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {activeCount} {activeCount === 1 ? "task" : "tasks"} remaining
        </p>
      </header>

      {/* Add Task Input */}
      <div className="flex items-center gap-3 mb-6">
        <input
          type="text"
          placeholder="Add a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          className="flex-1 h-11 px-4 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-shadow"
        />
        <button
          onClick={addTask}
          disabled={newTask.trim() === ""}
          className="h-11 w-11 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label="Add task"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 p-1 bg-secondary rounded-lg mb-6">
        {(["all", "active", "completed"] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors capitalize",
              filter === f
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="space-y-2">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            {filter === "all"
              ? "No tasks yet. Add one above!"
              : filter === "active"
                ? "No active tasks"
                : "No completed tasks"}
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={cn(
                "flex items-center gap-3 p-4 bg-card rounded-lg border border-border cursor-pointer transition-all hover:border-ring group",
                task.completed && "opacity-60"
              )}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && toggleTask(task.id)}
              aria-pressed={task.completed}
            >
              <div
                className={cn(
                  "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors",
                  task.completed
                    ? "bg-accent border-accent"
                    : "border-muted-foreground group-hover:border-accent"
                )}
              >
                {task.completed ? (
                  <Check className="w-3 h-3 text-accent-foreground" />
                ) : (
                  <Circle className="w-3 h-3 text-transparent" />
                )}
              </div>
              <span
                className={cn(
                  "flex-1 text-foreground transition-all",
                  task.completed && "line-through text-muted-foreground"
                )}
              >
                {task.title}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
