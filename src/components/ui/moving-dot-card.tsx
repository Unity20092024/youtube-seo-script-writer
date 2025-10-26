import React, { useState, useEffect } from "react";

export default function DotCard({ target = 777000, duration = 2000 }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = target;
    const range = end - start;
    if (range <= 0) return;
    const increment = Math.ceil(end / (duration / 50));
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      setCount(start);
    }, 50);
    return () => clearInterval(timer);
  }, [target, duration]);
  const display = count < 1000 ? count : `${Math.floor(count / 1000)}k`;
  return (
    <div className="outer relative flex flex-col items-center p-4 rounded-xl bg-gradient-to-br from-purple-700 to-fuchsia-600 text-white shadow-lg">
      <div className="dot absolute w-5 h-5 bg-pink-400 rounded-full animate-ping"></div>
      <div className="text-4xl font-bold">{display}</div>
      <div className="label text-sm opacity-80">Views</div>
    </div>
  );
}
