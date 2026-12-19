"use client"

import { Calendar, ChevronRight, Flag, Hotel, Plane, TrainFront, HelpCircle, User, X } from "lucide-react";
import { useState } from "react";

function getIcon(category: string) {
    if (category === "flight") return Plane
    if (category === "hotel") return Hotel
    if (category === "rail") return TrainFront
    return HelpCircle
}

function getBarColor(category: string) {
    if (category === "flight") return "bg-blue-500"
    if (category === "hotel") return "bg-sky-400"
    if (category === "rail") return "bg-green-500"
    return "bg-pink-500"
}

function getPriorityColor(priority: string) {
    if (priority === "high") return "bg-red-50 text-red-600"
    if (priority === "medium") return "bg-yellow-50 text-yellow-700"
    return "bg-green-50 text-green-600"
}

function getStatusColor(status: string) {
    if (status === "open") return "bg-blue-100 text-blue-700"
    if (status === "in_process") return "bg-green-100 text-green-700"
    if (status === "need_reply") return "bg-yellow-100 text-yellow-700"
    return "bg-gray-200 text-gray-600"
}

// in_process  ->  In process
function makeReadable(text: string) {
    if (!text) return ""
    const withSpaces = text.replace(/_/g, " ")
    return withSpaces.charAt(0).toUpperCase() + withSpaces.slice(1)
}

// 2026-12-19T07:45:19.386+00:00  ->  2026-12-19 07:45
function makeDate(date: string) {
    if (!date) return ""
    return date.slice(0, 16).replace("T", " ")
}

export default function ListPlans({ data }: any) {
    const [selected, setSelected] = useState<any>(null)

    const items = data?.items ?? []
    const total = data?.pagination?.totalItems ?? items.length

    return (
        <div className="w-full mt-5">
            <h2 className="text-lg font-bold text-slate-900 mb-3">Support Requests ({total})</h2>

            <div className="flex flex-col gap-3">
                {items.map((item: any) => {
                    const Icon = getIcon(item.category)

                    return (
                        <div
                            key={item.id}
                            onClick={() => setSelected(item)}
                            className="relative flex items-center gap-3 bg-white rounded-xl shadow-md p-3 pl-4 overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                        >
                            <span className={`absolute left-0 top-2 bottom-2 w-1.5 rounded-full ${getBarColor(item.category)}`} />

                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="text-sm leading-5">
                                        <p className="flex items-center gap-1.5 font-bold text-blue-600">
                                            {item.isUnread && <span className="w-2 h-2 rounded-full bg-blue-600" />}
                                            Ref: {item.reference}
                                        </p>
                                        <p className="font-bold text-slate-900">PO: {item.poNumber}</p>
                                    </div>

                                    <div className="flex flex-col items-end gap-1 shrink-0">
                                        <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${getPriorityColor(item.priority)}`}>
                                            <Flag size={12} />
                                            {makeReadable(item.priority)}
                                        </span>
                                        <span className={`px-3 py-0.5 rounded-full text-xs font-semibold ${getStatusColor(item.status)}`}>
                                            {makeReadable(item.status)}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-start gap-2 mt-1">
                                    <Icon size={20} className="text-blue-600 mt-0.5 shrink-0" />
                                    <div className="min-w-0">
                                        <p className="font-bold text-slate-900">{item.title}</p>
                                        <p className="text-xs text-gray-500 truncate">{item.subtitle}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 mt-2 text-xs text-slate-700">
                                    <span className="flex items-center gap-1">
                                        <Calendar size={14} />
                                        {makeDate(item.createdAt)}
                                    </span>
                                    <span className="flex items-center gap-1 border-l border-gray-300 pl-3">
                                        <User size={14} />
                                        {item.requester?.displayName}
                                    </span>
                                </div>
                            </div>

                            <ChevronRight size={20} className="shrink-0 text-slate-700" />
                        </div>
                    )
                })}
            </div>

            {selected && (
                <div
                    className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50"
                    onClick={() => setSelected(null)}
                >
                    <div
                        className="w-full sm:max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="sticky top-0 flex items-center justify-between bg-blue-50 px-4 py-3">
                            <h3 className="font-bold text-slate-900">Request Details</h3>
                            <button type="button" onClick={() => setSelected(null)} className="p-1 rounded-lg hover:bg-blue-100">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-4 text-sm">
                            <p className="text-lg font-bold text-slate-900">{selected.title}</p>
                            <p className="text-gray-500 mb-3">{selected.subtitle}</p>

                            <div className="flex gap-2 mb-4">
                                <span className={`px-3 py-0.5 rounded-full text-xs font-semibold ${getPriorityColor(selected.priority)}`}>
                                    {makeReadable(selected.priority)}
                                </span>
                                <span className={`px-3 py-0.5 rounded-full text-xs font-semibold ${getStatusColor(selected.status)}`}>
                                    {makeReadable(selected.status)}
                                </span>
                            </div>

                            <Row label="Reference" value={selected.reference} />
                            <Row label="PO Number" value={selected.poNumber} />
                            <Row label="Category" value={makeReadable(selected.category)} />
                            <Row label="Type" value={makeReadable(selected.type)} />
                            <Row label="Customer" value={selected.requester?.displayName} />
                            <Row label="Agency" value={selected.requester?.agencyName} />
                            <Row label="Assignee" value={selected.assignee ?? "Not assigned"} />
                            <Row label="Created" value={makeDate(selected.createdAt)} />
                            <Row label="Updated" value={makeDate(selected.updatedAt)} />
                            <Row label="Messages" value={selected.messageCount} />
                            <Row label="Attachments" value={selected.attachmentCount} />

                            {selected.booking && (
                                <div className="mt-4 p-3 rounded-lg bg-gray-50">
                                    <p className="font-bold text-slate-900 mb-2">Booking</p>
                                    <Row label="Provider" value={selected.booking.provider} />
                                    <Row label="Status" value={makeReadable(selected.booking.bookingStatus)} />
                                    <Row label="Passengers" value={selected.booking.passengerCount} />
                                    <Row label="Total" value={`${selected.booking.totalAmount} ${selected.booking.currency}`} />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

function Row({ label, value }: { label: string; value: any }) {
    return (
        <div className="flex justify-between gap-4 py-1.5 border-b border-gray-100 last:border-b-0">
            <span className="text-gray-500">{label}</span>
            <span className="font-semibold text-slate-900 text-right">{value ?? "-"}</span>
        </div>
    )
}