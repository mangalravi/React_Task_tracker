import { useState, useCallback, useEffect } from "react";
import { useSelector } from "react-redux";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";
import StatsDashboard from "./components/StatsDashboard";
import HistoryControls from "./components/HistoryControls";
import DataControls from "./components/DataControls";
import { filterTasks } from "./utils/taskFilters";

function App() {
  const allTasks = useSelector((state) => state.tasks.tasks);
  const [filterParams, setFilterParams] = useState({
    status: "all",
    searchTerm: "",
    selectedCategory: "all",
  });

  const filteredTasks = filterTasks(
    allTasks,
    filterParams.status,
    filterParams.searchTerm,
    filterParams.selectedCategory
  );

  const completedTasks = allTasks.filter((t) => t.completed).length;

  const handleFilterChange = useCallback((newParams) => {
    setFilterParams(newParams);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "z") {
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header totalTasks={allTasks.length} completedTasks={completedTasks} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 md:py-8 space-y-6 md:space-y-8">
        <TaskForm />

        <div className="lg:col-span-3 space-y-4 md:space-y-6">
          <FilterBar tasks={allTasks} onFilterChange={handleFilterChange} />

          <TaskList tasks={filteredTasks} />
        </div>

        <aside className="lg:col-span-1 space-y-4 md:space-y-6">
          <StatsDashboard tasks={allTasks} />

          <div className="bg-white rounded-lg shadow-md p-4 md:p-6 space-y-4">
            <h3 className="text-lg md:text-xl font-bold text-gray-900">
              Actions
            </h3>

            <HistoryControls />

            <DataControls />
          </div>
        </aside>
      </main>

      <footer className="bg-gray-900 text-white py-4 md:py-6 text-center">
        <p className="text-xs md:text-sm opacity-75">
          Task Tracker © 2025 | Built with React, Redux Toolkit & Tailwind CSS
        </p>
      </footer>
    </div>
  );
}

export default App;
