"use client"
import useDelayedLoadin from "@/core/hooks/useDelayedLoading";
import { useIsFetching, useIsMutating } from "@tanstack/react-query";

export default function GlobalLoader() {
    const fetching = useIsFetching();
    const mutating = useIsMutating();
    const isLoading = fetching > 0 || mutating > 0

    const isVisible = useDelayedLoadin(isLoading, {
        showDelay: 200,
        hideDelay: 300
    })

    const isAdmin = getIsAdmin();

    if (!isVisible) return null;

    return isAdmin ? <AdminSpinner /> : <DefaultSpinner />
}

function getIsAdmin() {
    if (typeof window === "undefined") return false;
    return window.location.pathname.startsWith("/admin")
}

function DefaultSpinner() {
    return (
        <div className="fixed inset-0 z-[1000] bg-white/70 backdrop-blur-md flex items-center justify-center">

            <div className="flex flex-col items-center gap-6">

                {/* Loader */}
                <div className="relative size-24 flex items-center justify-center">

                    {/* Background Ring */}
                    <div className="absolute inset-0 rounded-full border-[3px] border-[#edf1df]" />

                    {/* Main Ring */}
                    <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-[#a8c94b] border-r-[#a8c94b] animate-spin" />

                    {/* Inner Ring */}
                    <div
                        className="absolute inset-3 rounded-full border-[2px] border-transparent border-b-[#c5d98b] animate-spin"
                        style={{
                            animationDuration: "1.5s",
                            animationDirection: "reverse",
                        }}
                    />

                    {/* Center Icon */}
                    <div className="size-12 rounded-2xl bg-[#a8c94b] flex items-center justify-center shadow-lg shadow-[#a8c94b]/25">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            className="size-7 text-white"
                        >
                            <path
                                d="M12 2.5L14.7 9.3L21.5 12L14.7 14.7L12 21.5L9.3 14.7L2.5 12L9.3 9.3L12 2.5Z"
                                fill="currentColor"
                            />
                        </svg>
                    </div>
                </div>

                {/* Text */}
                <div className="flex flex-col items-center gap-2">

                    <p className="text-[15px] font-bold text-[#252820]">
                        آکو اسپرت
                    </p>

                    <p className="text-xs text-[#858a78]">
                        در حال آماده‌سازی اطلاعات...
                    </p>

                    {/* Loading Dots */}
                    <div className="flex items-center gap-1.5 mt-2">
                        {[0, 150, 300].map((delay) => (
                            <span
                                key={delay}
                                className="size-1.5 rounded-full bg-[#a8c94b] animate-bounce"
                                style={{
                                    animationDelay: `${delay}ms`,
                                }}
                            />
                        ))}
                    </div>

                </div>

            </div>
        </div>
    );
}

export function AdminSpinner() {
    return (
        <div className="fixed inset-0 z-[1000] bg-white/60 backdrop-blur-md flex flex-col items-center justify-center gap-6">

            {/* اسپینر دوتایی */}
            <div className="relative size-20">
                {/* حلقه‌ی پس‌زمینه */}
                <div className="absolute inset-0 rounded-full border-[3px] border-neutral-100" />

                {/* حلقه‌ی سبز چرخان */}
                <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-green-6 animate-spin" />

                {/* حلقه‌ی خاکستری چرخان (برعکس) */}
                <div
                    className="absolute inset-0 rounded-full border-[3px] border-transparent border-b-neutral-300 animate-spin"
                    style={{ animationDuration: '1.5s', animationDirection: 'reverse' }}
                />

                {/* نقطه‌ی مرکزی */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="size-3 rounded-full bg-green-6 animate-pulse shadow-[0_0_12px_rgba(163,230,53,0.6)]" />
                </div>
            </div>

            {/* متن */}
            <div className="flex flex-col items-center gap-2">
                <p className="text-sm font-bold text-black-10 tracking-wide">
                    در حال بارگذاری
                </p>
                <div className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-green-6 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="size-1.5 rounded-full bg-green-6 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="size-1.5 rounded-full bg-green-6 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
            </div>
        </div>
    );
}