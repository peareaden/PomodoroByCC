type Mode = "work" | "shortBreak" | "longBreak";

interface TimerProps {
  timeLeft: number;
  total: number;
  mode: Mode;
}

const MODE_COLORS: Record<Mode, string> = {
  work: "text-red-500",
  shortBreak: "text-green-500",
  longBreak: "text-blue-500",
};

const MODE_BG_COLORS: Record<Mode, string> = {
  work: "stroke-red-500",
  shortBreak: "stroke-green-500",
  longBreak: "stroke-blue-500",
};

function Timer({ timeLeft, total, mode }: TimerProps) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const display = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

  const progress = total > 0 ? (total - timeLeft) / total : 0;
  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="relative w-52 h-52">
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="104"
          cy="104"
          r="90"
          fill="none"
          stroke="#333"
          strokeWidth="8"
        />
        <circle
          cx="104"
          cy="104"
          r="90"
          fill="none"
          className={MODE_BG_COLORS[mode]}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: "stroke-dashoffset 0.5s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={`text-5xl font-bold ${MODE_COLORS[mode]}`}>
          {display}
        </span>
      </div>
    </div>
  );
}

export default Timer;