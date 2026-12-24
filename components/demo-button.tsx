"use client";
import { useState } from "react";
export function DemoButton({ label, done, className }: { label: string; done: string; className: string }) {
  const [on, setOn] = useState(false);
  return <button type="button" className={className} onClick={() => setOn(!on)} aria-live="polite">{on ? done : label}</button>;
}
