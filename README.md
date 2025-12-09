# Task Tracker Application

A comprehensive task management application built with React, Redux Toolkit, and Tailwind CSS. Manage your daily tasks efficiently with advanced filtering, statistics, and data persistence.

## Features

### Core Functionality
- ✅ **Create, Read, Update, Delete (CRUD)** - Full task management capabilities
- ✅ **Task Status** - Toggle completion status of tasks
- ✅ **Filtering** - Filter tasks by status (all, completed, active)
- ✅ **Search** - Search functionality to find specific tasks
- ✅ **Categories** - Organize tasks with categories/tags
- ✅ **Priority Levels** - Assign priority levels (high, medium, low) to tasks

### Advanced Features
- ✅ **Statistics Dashboard** - View task completion statistics and progress
- ✅ **Undo/Redo** - History functionality for actions
- ✅ **Export/Import** - Export and import task data as JSON
- ✅ **Data Persistence** - Automatic saving to localStorage
- ✅ **Responsive Design** - Mobile-first, fully responsive UI
- ✅ **Color Coding** - Visual indicators for priority and status
- ✅ **Accessibility** - Full keyboard navigation and ARIA labels

## Project Structure

\`\`\`
src/
├── components/
│   ├── TaskForm.jsx          # Form to add new tasks
│   ├── TaskCard.jsx          # Individual task display and edit
│   ├── TaskList.jsx          # List container for all tasks
│   ├── FilterBar.jsx         # Search and filter controls
│   ├── Header.jsx            # App header with progress info
│   ├── StatsDashboard.jsx    # Statistics and analytics
│   ├── HistoryControls.jsx   # Undo/Redo buttons
│   └── DataControls.jsx      # Export/Import/Clear buttons
├── slices/
│   └── tasksSlice.js         # Redux task state management
├── store/
│   └── store.js              # Redux store configuration
├── hooks/
│   └── useLocalStorage.js    # Custom hook for localStorage
├── utils/
│   ├── taskFilters.js        # Filtering and utility functions
│   └── exportImport.js       # Import/Export utilities
├── App.jsx                   # Main application component
├── main.jsx                  # React entry point
└── index.css                 # Global styles
\`\`\`

## Installation & Setup

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Steps

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd task-tracker
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Start development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Build for production**
   \`\`\`bash
   npm run build
   \`\`\`

5. **Preview production build**
   \`\`\`bash
   npm run preview
   \`\`\`

## Usage Guide

### Adding Tasks
1. Fill in the task title (required)
2. Optionally add a description
3. Select a category from the dropdown
4. Choose a priority level
5. Click "Add Task"

### Managing Tasks
- **Edit**: Click the "Edit" button to modify task details
- **Complete**: Check the checkbox to mark tasks as complete
- **Delete**: Click "Delete" to remove a task
- **Search**: Use the search bar to filter tasks by title or description

### Filtering Tasks
- **Status**: Filter by All, Active, or Completed tasks
- **Category**: View tasks from specific categories
- **Search**: Real-time search across all task fields

### Statistics
View your progress with:
- Total tasks count
- Completed tasks count
- Active tasks count
- High-priority pending tasks
- Overall completion percentage
- Progress bar visualization

### History Management
- **Undo**: Revert the last action
- **Redo**: Re-apply the last undone action

### Data Management
- **Export**: Download all tasks as a JSON backup
- **Import**: Load tasks from a previously exported JSON file
- **Clear All**: Remove all tasks (confirmation required)

## Technology Stack

- **Frontend Framework**: React 18
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Data Persistence**: localStorage

## Code Quality

- ✅ Clean, maintainable code following React best practices
- ✅ Reusable, modular components
- ✅ Optimized performance with React hooks
- ✅ Proper error handling and validation
- ✅ Accessibility (WCAG 2.1) compliant
- ✅ Responsive design for all devices

## Performance Optimizations

- Memoized selectors to prevent unnecessary re-renders
- useCallback hooks for event handlers
- Efficient state management with Redux Toolkit
- Optimized list rendering
- CSS transitions for smooth animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] Drag-and-drop task reordering
- [ ] Task due dates and reminders
- [ ] Recurring tasks
- [ ] Task collaboration
- [ ] Task notes and attachments
- [ ] Dark mode toggle
- [ ] Multiple task lists
- [ ] Task templates

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues and feature requests, please create an issue in the repository.

---

Built with ❤️ using React and Redux Toolkit
