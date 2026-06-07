interface ControlsProps {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

function Controls({ isRunning, onStart, onPause, onReset }: ControlsProps) {
  return (
    <div className="flex gap-4">
      {isRunning ? (
        <button
          onClick={onPause}
          className="px-6 py-3 bg-gray-700 hover:bg-gray-800 text-white font-semibold rounded-lg transition-colors"
        >
          暂停
        </button>
      ) : (
        <button
          onClick={onStart}
          className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors"
        >
          开始
        </button>
      )}
      <button
        onClick={onReset}
        className="px-6 py-3 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold rounded-lg transition-colors"
      >
        重置
      </button>
    </div>
  );
}

export default Controls;