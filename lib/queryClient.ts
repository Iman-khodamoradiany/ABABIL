import { QueryClient, MutationCache, QueryCache } from '@tanstack/react-query';
import { toast } from 'react-toastify';

export const queryClient = new QueryClient({
    mutationCache: new MutationCache({
        onSuccess: (data: any, _variables, _context, mutation) => {
            if (mutation.meta?.skipToast) return;

            const msg = mutation.meta?.successMessage ?? data?.message;
            if (msg) toast.success(msg);
        },
        onError: (error, _variables, _context, mutation) => {
            if (mutation.meta?.skipToast) return;
            if (error?.message?.includes('نشست شما منقضی')) return;
            const msg = mutation.meta?.message ?? error?.message ?? 'خطا در انجام عملیات';
            toast.error(msg as any);
        },
    }),

    queryCache: new QueryCache({
        onError: (error, query) => {
            if (query.meta?.skipToast) return;
            if (error?.message?.includes('نشست شما منقضی')) return;

                const msg = query.meta?.message ?? error?.message ?? 'خطا در دریافت اطلاعات';
                toast.error(msg as any);
        },
    }),

    defaultOptions: {
        queries: {
            refetchOnMount: false,
            refetchOnWindowFocus: false,
            retry: 0,
        },
    },
});