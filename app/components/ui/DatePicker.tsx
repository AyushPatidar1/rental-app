"use client";
import { useState, useRef, useEffect } from "react";

interface DatePickerProps {
  value?: string; // expected in YYYY-MM-DD
  onChange: (val: string) => void;
  placeholder?: string;
  className?: string;
}

// Utility: format date parts to YYYY-MM-DD
function toYMD(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function DatePicker({ value, onChange, placeholder = "Select date", className = "" }: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [viewDate, setViewDate] = useState(() => (value ? new Date(value) : new Date()));
  const ref = useRef<HTMLDivElement | null>(null);

  // Close on outside click
  useEffect(() => {
    function handle(e: MouseEvent) {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  // Days in month grid
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const weeks: Array<(number | null)[]> = [];
  let currentWeek: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) currentWeek.push(null);
  for (let day = 1; day <= daysInMonth; day++) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }

  const selectedDate = value ? new Date(value) : null;

  function selectDay(day: number) {
    const d = new Date(year, month, day);
    onChange(toYMD(d));
    setOpen(false);
  }

  function changeMonth(delta: number) {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  }

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full h-[42px] p-3 border border-gray-300 rounded-lg bg-white text-left focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm sm:text-base"
      >
        <span className={value ? "text-black" : "text-[#94A3B8]"}>{value || placeholder}</span>
        <img
          src="/celender.png"
          alt="calendar"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 pointer-events-none"
        />
      </button>
      {open && (
        <div className="absolute left-0 right-0 mt-1 z-50 bg-white border border-gray-200 rounded-lg shadow-lg p-2 sm:p-3">
          <div className="flex items-center justify-between mb-2">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              className="px-2 py-1 text-sm rounded hover:bg-gray-100"
            >
              ‹
            </button>
            <div className="text-sm font-medium">
              {viewDate.toLocaleString(undefined, { month: "long" })} {year}
            </div>
            <button
              type="button"
              onClick={() => changeMonth(1)}
              className="px-2 py-1 text-sm rounded hover:bg-gray-100"
            >
              ›
            </button>
          </div>
          <div className="grid grid-cols-7 text-[10px] sm:text-xs mb-1 text-gray-500">
            {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => <div key={d} className="text-center">{d}</div>)}
          </div>
          <div className="space-y-1">
            {weeks.map((week, wi) => (
              <div key={wi} className="grid grid-cols-7 gap-1">
                {week.map((day, di) => {
                  if (!day) return <div key={di} className="h-8" />;
                  const isSelected = selectedDate && selectedDate.getDate() === day && selectedDate.getMonth() === month && selectedDate.getFullYear() === year;
                  return (
                    <button
                      key={di}
                      type="button"
                      onClick={() => selectDay(day)}
                      className={`h-8 rounded text-[10px] sm:text-xs flex items-center justify-center transition border border-transparent ${
                        isSelected ? 'bg-indigo-600 text-white' : 'hover:bg-gray-100'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between">
            <button
              type="button"
              onClick={() => { onChange(toYMD(new Date())); setViewDate(new Date()); setOpen(false); }}
              className="text-xs sm:text-sm px-2 py-1 rounded bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => { onChange(''); setOpen(false); }}
              className="text-xs sm:text-sm px-2 py-1 rounded text-gray-600 hover:bg-gray-100"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
