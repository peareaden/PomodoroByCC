type Mode = "work" | "shortBreak" | "longBreak";

interface ModeSelectorProps {
  mode: Mode;
  onModeChange: (mode: Mode) => void;
}

const MODES: { value: Mode; label: string }[] = [
  { value: "work", label: "番茄钟" },
  { value: "shortBreak", label: "短休息" },
  { value: "longBreak", label: "长休息" },
];

function ModeSelector({ mode, onModeChange }: ModeSelectorProps) {
  return (
    <div className="flex gap-2 bg-gray-200 rounded-lg p-1">
      {MODES.map((m) => (
        <button
          key={m.value}
          onClick={() => onModeChange(m.value)}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            mode === m.value
              ? "bg-blue-500 text-white"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}

export default ModeSelector;