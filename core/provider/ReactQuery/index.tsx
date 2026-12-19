"use client";

import { getQueryClient } from "@/core/config/ReactQuery";
import { queryClient } from "@/lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";

export default function QueryProvider({
    children,
}: {
    children: React.ReactNode;
}) {

    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
}