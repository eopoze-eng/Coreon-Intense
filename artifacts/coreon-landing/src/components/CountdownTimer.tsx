import { useEffect, useState } from "react";

export default function CountdownTimer() {
  const [seconds, setSeconds] = useState(18 * 60 + 47);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");

  return (
    <div className="countdown-bar w-full text-white text-center font-bold text-sm py-2 tracking-wider">
      ULTIMAS UNIDADES — {mins}:{secs}
    </div>
  );
}
