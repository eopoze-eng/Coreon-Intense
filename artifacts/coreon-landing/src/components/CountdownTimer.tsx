import { useEffect, useState } from "react";

export default function CountdownTimer() {
  const [seconds, setSeconds] = useState(12 * 60 + 52);
  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return (
    <div className="countdown-bar w-full text-center py-2 px-4">
      <span className="text-red-600 font-bold text-sm tracking-wide">
        ÚLTIMAS UNIDADES &nbsp; {m}:{s}
      </span>
    </div>
  );
}
