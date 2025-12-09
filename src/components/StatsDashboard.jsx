"use client";

import { useMemo } from "react";

const StatCard = ({ label, value, color }) => (
  <div
    className={`${color} rounded-lg p-4 md:p-6 text-white shadow-md text-center`}
  >
    <p className="text-xs md:text-sm font-medium opacity-90">{label}</p>
    <p className="text-2xl md:text-4xl font-bold mt-2">{value}</p>
  </div>
);

const StatsDashboard = ({ tasks }) => {
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const active = total - completed;
    const highPriority = tasks.filter(
      (t) => t.priority === "high" && !t.completed
    ).length;

    const completionPercentage =
      total === 0 ? 0 : Math.round((completed / total) * 100);

    const categoryCount = {};
    tasks.forEach((task) => {
      categoryCount[task.category] = (categoryCount[task.category] || 0) + 1;
    });

    const topCategory =
      Object.keys(categoryCount).length > 0
        ? Object.keys(categoryCount).reduce((a, b) =>
            categoryCount[a] > categoryCount[b] ? a : b
          )
        : "N/A";

    return {
      total,
      completed,
      active,
      highPriority,
      completionPercentage,
      topCategory,
    };
  }, [tasks]);

  return (
    <div className="w-full bg-white rounded-lg shadow-md p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-bold mb-4 text-dark">
        Statistics
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
        <StatCard label="Total Tasks" value={stats.total} color="bg-primary" />
        <StatCard
          label="Completed"
          value={stats.completed}
          color="bg-success"
        />
        <StatCard label="Active" value={stats.active} color="bg-warning" />
        <StatCard
          label="High Priority"
          value={stats.highPriority}
          color="bg-danger"
        />
        <StatCard
          label="Completion Rate"
          value={`${stats.completionPercentage}%`}
          color="bg-secondary"
        />
        <StatCard
          label="Top Category"
          value={stats.topCategory}
          color="bg-blue-500"
        />
      </div>

      <div className="mt-6 bg-gradient-to-r from-primary to-secondary rounded-lg p-4 md:p-6 text-white">
        <h3 className="text-lg md:text-xl font-bold mb-3">Progress Overview</h3>
        <div className="w-full bg-white bg-opacity-30 rounded-full h-4 overflow-hidden">
          <div
            className="bg-white h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${stats.completionPercentage}%` }}
          />
        </div>
        <p className="text-sm mt-2 opacity-90">
          You're {stats.completionPercentage}% through your tasks! Keep up the
          great work!
        </p>
      </div>
    </div>
  );
};

export default StatsDashboard;
