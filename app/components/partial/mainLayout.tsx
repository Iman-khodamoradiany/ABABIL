import { Bell, ChevronDown, Headset, Menu } from "lucide-react";
import { ReactNode } from "react";

export default function MainLayout({ children }: { children: ReactNode }) {
    return (
        <div className="w-full">
            <header className="w-full flex justify-between items-center p-2">
                <div className="flex justify-center items-center gap-5">
                    <div>
                        <Menu />
                    </div>
                    <div className="flex justify-center items-center gap-2">
                        <Headset />
                        <h1 className="font-bold text-lg">Support Center</h1>
                    </div>
                </div>
                <div className="flex justify-center items-center gap-2">
                    <div className="relative">
                        <Bell />
                        <span className="w-1.5 h-1.5 rounded-full absolute -top-1 bg-red-500 right-0.5"></span>
                    </div>
                    <div className="bg-blue-50 pr-3 h-9 rounded-full w-20 flex justify-between items-center">
                        <div className="h-9 w-9 rounded-full flex justify-center items-center bg-blue-200">
                            AN
                        </div>
                        <ChevronDown />
                    </div>
                </div>
            </header>
            <main>{children}</main>
        </div>
    )
}