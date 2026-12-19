"use client"
import { CategoryData, ICategory } from "@/core/constans/homePageData";
import { Plus } from "lucide-react";
import { useState } from "react";

export default function Category() {
    const [isActive, setIsActive] = useState(0)
    return (
        <div className="w-full">
            <div className="w-full flex justify-between items-center gap-2">
                {CategoryData.map((item: ICategory, index: number) => {
                    const Icon = item.Icons;

                    return (
                        <div key={item.title}
                            onClick={() => setIsActive(index)}
                            className={`flex justify-center items-center gap-1 w-1/4 h-10 rounded-xl text-sm ${isActive == index ? "bg-blue-600 text-white" : "bg-blue-50 text-black"}`}>
                            <Icon size={17} />
                            <p>{item.title}</p>
                        </div>
                    );
                })}


            </div>

            <div className="w-full mt-3">
                <button className="w-full text-sm gap-3 font-bold bg-blue-600 rounded-xl mt-3 flex justify-center items-center py-2 text-white">
                    <Plus size={15}/>
                    <p className="mb-1">New Request</p>
                </button>
            </div>
        </div>
    );
}