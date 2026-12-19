
import { Loader2 } from "lucide-react";

export default function Loading() {
    return (
        <div className="min-h-[70vh] w-full flex flex-col items-center justify-center gap-5">

            <div className="relative flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border-4 border-blue-100" />

                <Loader2
                    className="absolute w-16 h-16 text-blue-600 animate-spin"
                    strokeWidth={2.5}
                />

                <div className="absolute w-3 h-3 rounded-full bg-blue-600 animate-pulse" />
            </div>

            <div className="flex flex-col items-center gap-2">
                <h2 className="text-lg font-bold text-gray-800">
                    در حال بارگذاری
                </h2>

                <p className="text-sm text-gray-400">
                    لطفاً چند لحظه صبر کنید...
                </p>
            </div>

            <div className="w-40 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full w-1/2 bg-blue-600 rounded-full animate-pulse" />
            </div>

        </div>
    );
}
