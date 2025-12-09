"use client";

import { useDispatch, useSelector } from "react-redux";
import { undo, redo } from "../slices/tasksSlice";

const HistoryControls = () => {
  const dispatch = useDispatch();
  const { historyIndex, history } = useSelector((state) => state.tasks);

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  return (
    <div className="flex gap-2 md:gap-3">
      <button
        onClick={() => dispatch(undo())}
        disabled={!canUndo}
        className={`px-3 md:px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
          canUndo
            ? "bg-purple-500 text-white hover:bg-purple-600"
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
        aria-label="Undo"
        title="Undo last action (Ctrl+Z)"
      >
        ↶ Undo
      </button>
      <button
        onClick={() => dispatch(redo())}
        disabled={!canRedo}
        className={`px-3 md:px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
          canRedo
            ? "bg-purple-500 text-white hover:bg-purple-600"
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
        aria-label="Redo"
        title="Redo last action (Ctrl+Shift+Z)"
      >
        ↷ Redo
      </button>
    </div>
  );
};

export default HistoryControls;
