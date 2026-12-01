"use client";

import { useEffect, useState } from "react";

function greetingFor(hour: number) {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

/** Time-aware greeting, computed after mount so server and client markup match. */
export function Greeting({ name }: { name: string }) {
  const [text, setText] = useState("Welcome back");
  const [date, setDate] = useState("");

  useEffect(() => {
    const now = new Date();
    setText(greetingFor(now.getHours()));
    setDate(now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }));
  }, []);

  return (
    <>
      <p className="mb-1 h-4 text-xs font-medium uppercase tracking-[0.14em] text-ink-3">{date}</p>
      <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">
        {text}, {name}
      </h1>
    </>
  );
}
