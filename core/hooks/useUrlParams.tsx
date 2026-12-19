"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"

export function useUrlParams() {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const get = (key: string) => searchParams.get(key) ?? ""

    const set = (updates: Record<string, string>, resetPage = true) => {
        const params = new URLSearchParams(searchParams.toString())

        Object.entries(updates).forEach(([key, value]) => {
            if (value) params.set(key, value)
            else params.delete(key)
        })

        if (resetPage) params.set("page", "1")

        router.push(`${pathname}?${params.toString()}`, { scroll: false })
    }

    const reset = () => router.push(pathname, { scroll: false })

    return { get, set, reset }
}