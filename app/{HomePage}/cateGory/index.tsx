"use client"

import { CategoryData, ICategory } from "@/core/constans/homePageData";
import { useUrlParams } from "@/core/hooks/useUrlParams";
import { LucideIcon, Plus, Tag } from "lucide-react";
import { useState } from "react";
import CreateRequestModal from "../CreateRequestModal";

type ApiCategory = {
    value: string
    label: string
}

type Option = { value: string; label: string }

type Props = {
    data?: ApiCategory[]
    typeOptions?: Option[]
    priorityOptions?: Option[]
}

export default function Category({ data = [], typeOptions = [], priorityOptions = [] }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false)

    const { get, set } = useUrlParams()
    const activeCategory = get("category")

    const getIcon = (label: string): LucideIcon => {
        const found = CategoryData.find(
            (c: ICategory) => c.title.toLowerCase() === label.toLowerCase()
        )
        return found?.Icons ?? Tag
    }

    const handleCreate = (form: any) => {
        console.log(form) // اینجا خودت به API وصلش کن
        setIsModalOpen(false)
    }

    return (
        <div className="w-full">
            <div className="w-full flex justify-between items-center gap-2">
                {data.map((item) => {
                    const Icon = getIcon(item.label)
                    const isActive = activeCategory === item.value

                    return (
                        <button
                            key={item.value}
                            type="button"
                            onClick={() => set({ category: isActive ? "" : item.value })}
                            className={`flex justify-center items-center gap-1 flex-1 h-10 rounded-xl text-sm transition-colors ${isActive
                                ? "bg-blue-600 text-white"
                                : "bg-blue-50 text-black hover:bg-blue-100"
                                }`}
                        >
                            <Icon size={17} />
                            <p>{item.label}</p>
                        </button>
                    )
                })}
            </div>

            <div className="w-full mt-3">
                <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="w-full text-sm gap-3 font-bold bg-blue-600 rounded-xl mt-3 flex justify-center items-center py-2 text-white"
                >
                    <Plus size={15} />
                    <p className="mb-1">New Request</p>
                </button>
            </div>

            <CreateRequestModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleCreate}
                categoryOptions={data}
                typeOptions={typeOptions}
                priorityOptions={priorityOptions}
            />
        </div>
    );
}