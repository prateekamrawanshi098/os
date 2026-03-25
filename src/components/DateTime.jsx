import { useEffect, useState } from "react";

function MacDateTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000); // har second update

    return () => clearInterval(interval);
  }, []);

  const formatted = time.toLocaleString("en-US", {
    weekday: "short", // Mon
    month: "short", // Mar
    day: "numeric", // 23
    hour: "numeric", // 10
    minute: "2-digit", // 45
    hour12: true, // AM/PM
  });

  return <div>{formatted}</div>;
}

export default MacDateTime;
