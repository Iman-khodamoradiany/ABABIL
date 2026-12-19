import {
    QueryClient,
    QueryCache,
    MutationCache,
    isServer,
    defaultShouldDehydrateQuery,
} from "@tanstack/react-query";
import { showToast } from "@/lib/showToast";

function makeQueryClient() {
    return new QueryClient({
        queryCache: new QueryCache({
            onError: (error: any) => {
                if (error?.message?.includes("نشست شما منقضی")) return;
                showToast("error", error?.message || "خطا در دریافت اطلاعات");
            },
        }),
        mutationCache: new MutationCache({
            onSuccess: (data: any) => {
                if (data?.message) showToast("success", data.message);
            },
            onError: (error: any) => {
                if (error?.message?.includes("نشست شما منقضی")) return;
                showToast("error", error?.message || "خطا در انجام عملیات");
            },
        }),
        defaultOptions: {
            queries: {
                refetchOnMount: false,
                refetchOnWindowFocus: false,
                refetchOnReconnect: false,
                staleTime: 60 * 1000,
                retry: 0,
            },
            dehydrate: {
                shouldDehydrateQuery: (query) =>
                    defaultShouldDehydrateQuery(query) ||
                    query.state.status === "pending",
            },
        },
    });
}

let browserQueryClient: QueryClient | undefined;

export function getQueryClient() {
    if (isServer) {
        return makeQueryClient();
    }
    if (!browserQueryClient) browserQueryClient = makeQueryClient();
    return browserQueryClient;
}