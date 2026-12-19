"use client"
import { CategoryData, ICategory } from "@/core/constans/homePageData";
import { useState } from "react";

export default function Category() {
    const [isActive, setIsActive] = useState(0)
    return (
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
    );
}