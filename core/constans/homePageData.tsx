import { Bed, Building, Plane, Ticket } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ICategory {
    Icons: LucideIcon;
    title: string;
}

export const CategoryData: ICategory[] = [
    {
        Icons: Plane,
        title: "Flight"
    },
    {
        Icons: Bed,
        title: "Hotel"
    },
    {
        Icons: Ticket,
        title: "Rail"
    },
    {
        Icons: Building,
        title: "Other"
    },
];