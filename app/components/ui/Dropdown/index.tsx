'use client'

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Option = { value: string; label: string }

type Props = {
    value: string
    onChange: (value: string) => void
    options: Option[]
}

export default function Dropdown({ value, onChange, options }: Props) {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
        }
        document.addEventListener("mousedown", handler)
        return () => document.removeEventListener("mousedown", handler)
    }, [])

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false)
        }
        document.addEventListener("keydown", handler)
        return () => document.removeEventListener("keydown", handler)
    }, [])

    const selected = options.find((o) => o.value === value)

    return (
        <div ref={ref} className="relative w-full">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className={`flex items-center justify-between w-full h-10 px-3 rounded-lg border bg-white text-sm text-gray-700 transition-colors ${open ? "border-blue-500 ring-2 ring-blue-100" : "border-gray-300 hover:border-gray-400"
                    }`}
            >
                <span>{selected?.label}</span>
                <ChevronDown
                    size={18}
                    className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                />
            </button>

            <ul
                className={`absolute z-20 left-0 right-0 mt-1 p-1 bg-white border border-gray-200 rounded-lg shadow-xl origin-top transition-all duration-150 ${open ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"
                    }`}
            >
                {options.map((opt) => {
                    const isSelected = opt.value === value
                    return (
                        <li key={opt.value}>
                            <button
                                type="button"
                                onClick={() => {
                                    onChange(opt.value)
                                    setOpen(false)
                                }}
                                className={`flex items-center justify-between w-full px-3 py-2 rounded-md text-sm text-left transition-colors ${isSelected
                                        ? "bg-blue-50 text-blue-700 font-semibold"
                                        : "text-gray-700 hover:bg-gray-100"
                                    }`}
                            >
                                {opt.label}
                                {isSelected && <Check size={16} />}
                            </button>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}