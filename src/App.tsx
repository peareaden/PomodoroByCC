import { useState, useEffect } from "react";
import Timer from "./components/Timer";
import Controls from "./components/Controls";
import ModeSelector from "./components/ModeSelector";

type Mode = "work" | "shortBreak" | "longBreak";

const DURATIONS: Record<Mode, number> = {
  work: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

const MODE_LABELS: Record<Mode, string> = {
  work: "番茄钟",
  shortBreak: "短休息",
  longBreak: "长休息",
};

function App() {
  const [mode, setMode] = useState<Mode>("work");
  const [timeLeft, setTimeLeft] = useState(DURATIONS.work);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    setTimeLeft(DURATIONS[mode]);
    setIsRunning(false);
  }, [mode]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setTimeLeft(DURATIONS[mode]);
    setIsRunning(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-gray-800">
      <h1 className="text-2xl font-bold mb-6">番茄钟</h1>

      <ModeSelector mode={mode} onModeChange={setMode} />

      <div className="my-8">
        <Timer timeLeft={timeLeft} total={DURATIONS[mode]} mode={mode} />
      </div>

      <Controls
        isRunning={isRunning}
        onStart={handleStart}
        onPause={handlePause}
        onReset={handleReset}
      />

      <div className="mt-6 text-sm text-gray-500">
        {MODE_LABELS[mode]}
      </div>
    </div>
  );
}

export default App;