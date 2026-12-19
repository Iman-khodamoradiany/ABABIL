"use client";

import { useEffect } from "react";
import { ToastContainer } from "react-toastify";
import { toastify } from "@/components/ui/Toasts";
import { setToastFn } from "@/lib/showToast";

export default function ToastProvider() {
    useEffect(() => {
        setToastFn(toastify);
    }, []);

    return (
        <ToastContainer
            position="top-right"
            autoClose={3000}
            closeButton={false}
            pauseOnFocusLoss={false}
            pauseOnHover={false}
            draggable={false}
            rtl
            limit={3}
            toastClassName="custom-toast"
            newestOnTop
        />
    );
}