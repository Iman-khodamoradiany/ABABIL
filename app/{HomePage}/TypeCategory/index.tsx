"use client"

import { useUrlParams } from "@/core/hooks/useUrlParams";

type Status = {
    value: string
    label: string
}

type Props = {
    data?: Status[]
}

export default function TypeCategory({ data = [] }: Props) {
    const { get, set } = useUrlParams()
    const activeStatus = get("status")

    return (
        <div className="w-full mt-5">
            <div className="tabs-scroll w-full flex items-center gap-2">
                {data.map((item) => {
                    const isActive = activeStatus === item.value

                    return (
                        <button
                            key={item.value}
                            type="button"
                            onClick={() => set({ status: isActive ? "" : item.value })}
                            className={`shrink-0 h-10 px-4 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${isActive
                                ? "bg-blue-600 text-white"
                                : "bg-blue-50 text-slate-900 hover:bg-blue-100"
                                }`}
                        >
                            {item.label}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}