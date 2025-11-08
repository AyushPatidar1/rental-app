"use client";

import { useEffect, useRef, useState } from "react";

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

interface SelectProps {
  value?: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  hint?: string; // optional small helper text shown under placeholder
  className?: string; // wrapper class
  buttonClassName?: string; // trigger styles
}

export default function Select({
  value,
  onChange,
  options,
  placeholder = "Select",
  hint,
  className = "",
  buttonClassName = "",
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((s) => !s)}
        className={`w-full h-[42px] p-3 border border-gray-300 rounded-lg text-left bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm sm:text-base ${buttonClassName}`}
      >
        {selected ? (
          <span className="text-black">{selected.label}</span>
        ) : (
          <span className="block leading-tight">
            <span className="block text-[#94A3B8]">{placeholder}</span>
            {hint ? (
              <span className="block text-[10px] text-gray-400">{hint}</span>
            ) : null}
          </span>
        )}
        <svg
          className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 right-0 mt-1 z-50 max-h-56 overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-lg">
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              disabled={opt.disabled}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`w-full text-left px-3 py-2 text-sm sm:text-base hover:bg-gray-50 ${
                opt.disabled ? "text-gray-300 cursor-not-allowed" : "text-gray-800"
              } ${opt.value === value ? "bg-indigo-50" : ""}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
