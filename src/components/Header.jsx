const Header = ({ totalTasks, completedTasks }) => {
  return (
    <header className="bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-6 md:py-8">
        <h1 className="text-2xl md:text-4xl font-bold mb-2">Task Tracker</h1>
        <p className="text-blue-100 text-sm md:text-base">
          {completedTasks} of {totalTasks} tasks completed
        </p>
      </div>
    </header>
  )
}

export default Header
