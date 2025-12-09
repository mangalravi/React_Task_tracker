import TaskCard from "./TaskCard";

const TaskList = ({ tasks }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow-md">
        <p className="text-gray-500 text-lg md:text-xl">
          No tasks found. Create one to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 md:space-y-4">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;
