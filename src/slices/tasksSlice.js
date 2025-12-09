import { createSlice } from "@reduxjs/toolkit"

const STORAGE_KEY = "tasks_state"

const loadFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  } catch (error) {
    console.error("Error loading from localStorage:", error)
    return null
  }
}

const initialState = loadFromStorage() || {
  tasks: [],
  history: [],
  historyIndex: -1,
}

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        id: Date.now(),
        title: action.payload.title,
        description: action.payload.description || "",
        category: action.payload.category || "General",
        priority: action.payload.priority || "medium",
        completed: false,
        createdAt: new Date().toISOString(),
      }
      state.tasks.unshift(newTask)
      state.history = state.history.slice(0, state.historyIndex + 1)
      state.history.push(JSON.parse(JSON.stringify(state.tasks)))
      state.historyIndex++
      saveToStorage(state)
    },

    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload)
      state.history = state.history.slice(0, state.historyIndex + 1)
      state.history.push(JSON.parse(JSON.stringify(state.tasks)))
      state.historyIndex++
      saveToStorage(state)
    },

    updateTask: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload.id)
      if (task) {
        Object.assign(task, action.payload.updates)
        state.history = state.history.slice(0, state.historyIndex + 1)
        state.history.push(JSON.parse(JSON.stringify(state.tasks)))
        state.historyIndex++
        saveToStorage(state)
      }
    },

    toggleTask: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload)
      if (task) {
        task.completed = !task.completed
        state.history = state.history.slice(0, state.historyIndex + 1)
        state.history.push(JSON.parse(JSON.stringify(state.tasks)))
        state.historyIndex++
        saveToStorage(state)
      }
    },

    reorderTasks: (state, action) => {
      state.tasks = action.payload
      state.history = state.history.slice(0, state.historyIndex + 1)
      state.history.push(JSON.parse(JSON.stringify(state.tasks)))
      state.historyIndex++
      saveToStorage(state)
    },

    undo: (state) => {
      if (state.historyIndex > 0) {
        state.historyIndex--
        state.tasks = JSON.parse(JSON.stringify(state.history[state.historyIndex]))
        saveToStorage(state)
      }
    },

    redo: (state) => {
      if (state.historyIndex < state.history.length - 1) {
        state.historyIndex++
        state.tasks = JSON.parse(JSON.stringify(state.history[state.historyIndex]))
        saveToStorage(state)
      }
    },

    importTasks: (state, action) => {
      state.tasks = action.payload
      state.history = [JSON.parse(JSON.stringify(state.tasks))]
      state.historyIndex = 0
      saveToStorage(state)
    },

    clearTasks: (state) => {
      state.tasks = []
      state.history = [[]]
      state.historyIndex = 0
      saveToStorage(state)
    },
  },
})

const saveToStorage = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (error) {
    console.error("Error saving to localStorage:", error)
  }
}

export const { addTask, deleteTask, updateTask, toggleTask, reorderTasks, undo, redo, importTasks, clearTasks } =
  tasksSlice.actions

export default tasksSlice.reducer
