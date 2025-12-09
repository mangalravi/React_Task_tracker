"use client"

import { useDispatch, useSelector } from "react-redux"
import { importTasks, clearTasks } from "../slices/tasksSlice"
import { exportTasks, importTasks as importTasksUtil } from "../utils/exportImport"
import { useState, useRef } from "react"

const DataControls = () => {
  const dispatch = useDispatch()
  const tasks = useSelector((state) => state.tasks.tasks)
  const fileInputRef = useRef(null)
  const [isImporting, setIsImporting] = useState(false)
  const [importError, setImportError] = useState("")

  const handleExport = () => {
    if (tasks.length === 0) {
      alert("No tasks to export!")
      return
    }
    exportTasks(tasks)
  }

  const handleImportClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsImporting(true)
    setImportError("")

    try {
      const importedTasks = await importTasksUtil(file)
      dispatch(importTasks(importedTasks))
    } catch (error) {
      setImportError("Failed to import tasks. Please check the file format.")
      console.error("Import error:", error)
    } finally {
      setIsImporting(false)
      fileInputRef.current.value = ""
    }
  }

  const handleClear = () => {
    if (tasks.length === 0) {
      alert("No tasks to clear!")
      return
    }
    if (window.confirm("Are you sure you want to delete all tasks? This cannot be undone.")) {
      dispatch(clearTasks())
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2 md:gap-3">
        <button
          onClick={handleExport}
          className="px-3 md:px-4 py-2 bg-success text-white rounded-lg hover:bg-green-600 transition-colors font-medium text-sm"
          aria-label="Export tasks"
        >
          ↓ Export
        </button>
        <button
          onClick={handleImportClick}
          disabled={isImporting}
          className={`px-3 md:px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
            isImporting ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-success text-white hover:bg-green-600"
          }`}
          aria-label="Import tasks"
        >
          {isImporting ? "Importing..." : "↑ Import"}
        </button>
        <button
          onClick={handleClear}
          className="px-3 md:px-4 py-2 bg-danger text-white rounded-lg hover:bg-red-600 transition-colors font-medium text-sm"
          aria-label="Clear all tasks"
        >
          ✕ Clear All
        </button>
      </div>
      {importError && <p className="text-danger text-sm font-medium">{importError}</p>}

      <input
        type="file"
        accept=".json"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        aria-label="Import tasks file"
      />
    </div>
  )
}

export default DataControls
