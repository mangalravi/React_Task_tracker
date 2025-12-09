export const filterTasks = (tasks, status, searchTerm, selectedCategory) => {
  return tasks.filter((task) => {
    const matchesStatus =
      status === "all" || (status === "completed" && task.completed) || (status === "active" && !task.completed)

    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = selectedCategory === "all" || task.category === selectedCategory

    return matchesStatus && matchesSearch && matchesCategory
  })
}

export const getUniqueCategories = (tasks) => {
  const categories = new Set(tasks.map((task) => task.category))
  return Array.from(categories)
}

export const getPriorityColor = (priority) => {
  const colors = {
    high: "bg-danger",
    medium: "bg-warning",
    low: "bg-success",
  }
  return colors[priority] || colors.medium
}

export const getPriorityTextColor = (priority) => {
  const colors = {
    high: "text-danger",
    medium: "text-warning",
    low: "text-success",
  }
  return colors[priority] || colors.medium
}
