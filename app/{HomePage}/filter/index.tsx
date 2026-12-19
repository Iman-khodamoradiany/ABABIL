'use client'

import { Calendar, ChevronDown, RotateCw, Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Dropdown from "@/app/components/ui/Dropdown";

const priorityOptions = [
    { value: "all", label: "All" },
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" },
]

const typeOptions = [
    { value: "all", label: "All" },
    { value: "type1", label: "Type 1" },
    { value: "type2", label: "Type 2" },
]

export default function Filter() {
    const [isOpen, setIsOpen] = useState(true)
    const [fullyOpen, setFullyOpen] = useState(true)
    const [fromDate, setFromDate] = useState("")
    const [toDate, setToDate] = useState("")
    const [reference, setReference] = useState("")
    const [priority, setPriority] = useState("all")
    const [type, setType] = useState("all")

    const fromRef = useRef<HTMLInputElement>(null)
    const toRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (isOpen) {
            const t = setTimeout(() => setFullyOpen(true), 300)
            return () => clearTimeout(t)
        } else {
            setFullyOpen(false)
        }
    }, [isOpen])

    const handleSearch = () => {
        console.log({ fromDate, toDate, reference, priority, type })
    }

    const handleReset = () => {
        setFromDate("")
        setToDate("")
        setReference("")
        setPriority("all")
        setType("all")
    }

    const fieldBox = "flex items-center gap-2 w-full h-10 px-3 rounded-lg border border-gray-300 bg-white text-sm text-gray-700 focus-within:border-blue-500"
    const labelCls = "block mb-1 text-sm font-bold text-slate-900"
    const dateInput = "w-full min-w-0 outline-none bg-transparent cursor-pointer [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"

    return (
        <div className="w-full mt-5 bg-white shadow-2xl p-0.5 rounded-xl">
            <div
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center bg-blue-50 p-2 rounded-lg cursor-pointer select-none"
            >
                <div className="flex items-center gap-1.5 font-bold">
                    <SlidersHorizontal size={16} />
                    <p>Filters</p>
                </div>
                <div className={`${isOpen ? "rotate-180" : "rotate-0"} transition-transform duration-300`}>
                    <ChevronDown />
                </div>
            </div>

            <div
                className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
                <div className={fullyOpen && isOpen ? "overflow-visible" : "overflow-hidden"}>
                    <div className="p-3 grid grid-cols-2 gap-x-3 gap-y-3">
                        <div>
                            <label className={labelCls}>Creation Date</label>
                            <div className={fieldBox}>
                                <Calendar
                                    size={18}
                                    className="shrink-0 cursor-pointer"
                                    onClick={() => fromRef.current?.showPicker()}
                                />
                                <input
                                    ref={fromRef}
                                    type="date"
                                    value={fromDate}
                                    onChange={(e) => setFromDate(e.target.value)}
                                    onClick={() => fromRef.current?.showPicker()}
                                    className={dateInput}
                                />
                                <span>–</span>
                                <input
                                    ref={toRef}
                                    type="date"
                                    value={toDate}
                                    onChange={(e) => setToDate(e.target.value)}
                                    onClick={() => toRef.current?.showPicker()}
                                    className={dateInput}
                                />
                            </div>
                        </div>

                        <div>
                            <label className={labelCls}>Reference</label>
                            <div className={fieldBox}>
                                <Search size={18} className="shrink-0" />
                                <input
                                    type="text"
                                    value={reference}
                                    onChange={(e) => setReference(e.target.value)}
                                    placeholder="Enter Reference / PO"
                                    className="w-full outline-none bg-transparent"
                                />
                            </div>
                        </div>

                        <div>
                            <label className={labelCls}>Priority</label>
                            <Dropdown value={priority} onChange={setPriority} options={priorityOptions} />
                        </div>

                        <div>
                            <label className={labelCls}>Type</label>
                            <Dropdown value={type} onChange={setType} options={typeOptions} />
                        </div>

                        <button
                            onClick={handleSearch}
                            className="h-10 flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors"
                        >
                            <Search size={18} />
                            Search
                        </button>
                        <button
                            onClick={handleReset}
                            className="h-10 flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 font-semibold transition-colors"
                        >
                            <RotateCw size={18} />
                            Reset
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}