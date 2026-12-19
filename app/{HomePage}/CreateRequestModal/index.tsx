"use client"

import { X } from "lucide-react";
import { useEffect, useState } from "react";
import Dropdown from "@/app/components/ui/Dropdown";

export type CreateRequestForm = {
    category: string
    type: string
    priority: string
    poNumber: string
    subject: string
    description: string
}

type Option = { value: string; label: string }

type Props = {
    isOpen: boolean
    onClose: () => void
    onSubmit: (data: CreateRequestForm) => void
    categoryOptions?: Option[]
    typeOptions?: Option[]
    priorityOptions?: Option[]
}

const emptyForm: CreateRequestForm = {
    category: "",
    type: "",
    priority: "",
    poNumber: "",
    subject: "",
    description: "",
}

export default function CreateRequestModal({
    isOpen,
    onClose,
    onSubmit,
    categoryOptions = [],
    typeOptions = [],
    priorityOptions = [],
}: Props) {
    const [form, setForm] = useState<CreateRequestForm>(emptyForm)

    const setField = (key: keyof CreateRequestForm, value: string) => {
        setForm({ ...form, [key]: value })
    }

    useEffect(() => {
        if (!isOpen) return

        const handler = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose()
        }
        document.addEventListener("keydown", handler)
        document.body.style.overflow = "hidden"

        return () => {
            document.removeEventListener("keydown", handler)
            document.body.style.overflow = ""
        }
    }, [isOpen, onClose])

    if (!isOpen) return null

    const handleSubmit = () => {
        onSubmit(form)
        setForm(emptyForm)
    }

    const handleClose = () => {
        setForm(emptyForm)
        onClose()
    }

    const inputCls =
        "w-full h-10 px-3 rounded-lg border border-gray-300 bg-white text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
    const labelCls = "block mb-1 text-sm font-bold text-slate-900"

    return (
        <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4"
            onClick={handleClose}
        >
            <div
                className="w-full sm:max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 z-10 flex items-center justify-between bg-blue-50 px-4 py-3">
                    <h2 className="font-bold text-slate-900">New Request</h2>
                    <button
                        type="button"
                        onClick={handleClose}
                        className="p-1 rounded-lg hover:bg-blue-100"
                        aria-label="Close"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-4 flex flex-col gap-3">
                    <div>
                        <label className={labelCls}>Category</label>
                        <Dropdown
                            value={form.category}
                            onChange={(v) => setField("category", v)}
                            options={categoryOptions}
                        />
                    </div>

                    <div>
                        <label className={labelCls}>Type</label>
                        <Dropdown
                            value={form.type}
                            onChange={(v) => setField("type", v)}
                            options={typeOptions}
                        />
                    </div>

                    <div>
                        <label className={labelCls}>Priority</label>
                        <Dropdown
                            value={form.priority}
                            onChange={(v) => setField("priority", v)}
                            options={priorityOptions}
                        />
                    </div>

                    <div>
                        <label className={labelCls}>PO Number</label>
                        <input
                            type="text"
                            value={form.poNumber}
                            onChange={(e) => setField("poNumber", e.target.value)}
                            placeholder="PO13600001"
                            className={inputCls}
                        />
                    </div>

                    <div>
                        <label className={labelCls}>Subject</label>
                        <input
                            type="text"
                            value={form.subject}
                            onChange={(e) => setField("subject", e.target.value)}
                            placeholder="Cancel booking"
                            className={inputCls}
                        />
                    </div>

                    <div>
                        <label className={labelCls}>Description</label>
                        <textarea
                            value={form.description}
                            onChange={(e) => setField("description", e.target.value)}
                            placeholder="Please cancel this demo booking."
                            rows={4}
                            className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm text-gray-700 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-1">
                        <button
                            type="button"
                            onClick={handleSubmit}
                            className="h-10 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors"
                        >
                            Create
                        </button>
                        <button
                            type="button"
                            onClick={handleClose}
                            className="h-10 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 font-semibold transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}