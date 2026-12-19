
"use client";

import { getCookie, setCookie } from "@/lib/cookie";
import axios, { InternalAxiosRequestConfig } from "axios";

// ===== تنظیمات محیط =====
export const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

const isProduction = process.env.NODE_ENV === "production";
const API_TIMEOUT = 30 * 1000;

const TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";

// ===== Logger =====
const logger = {
    log: (...args: any[]) => {
        if (!isProduction) console.log(...args);
    },
    error: (...args: any[]) => {
        if (!isProduction) console.error(...args);
    },
    warn: (...args: any[]) => {
        if (!isProduction) console.warn(...args);
    },
};

// ===== نمونه axios =====
const api = axios.create({
    baseURL: `${BASE_URL}/api/v1/`,
    timeout: API_TIMEOUT,
    headers: {
        "Content-Type": "application/json",
    },
});

// ===== مسیرهای عمومی =====
const publicRoutes = [
    "User/SendOtp",
    "User/ConfirmOtp",
];

// ===== مدیریت خطا =====
const buildApiError = (
    data: any,
    fallbackMessage?: string,
    status?: number
): Error => {
    const apiError: any = new Error(
        data?.message || fallbackMessage || "خطایی رخ داد"
    );

    apiError.response = {
        data: data ?? null,
        status: status ?? null,
    };

    apiError.isApiError = true;
    apiError.originalData = data ?? null;
    apiError.code = data?.code ?? null;

    return apiError;
};

const isFailedResponse = (data: any): boolean =>
    !!data &&
    typeof data === "object" &&
    data.isSuccess === false;

const isBlob = (v: any): v is Blob =>
    typeof Blob !== "undefined" && v instanceof Blob;

const parseBlobError = async (
    blob: Blob
): Promise<any | null> => {
    try {
        const text = await blob.text();
        return JSON.parse(text);
    } catch {
        return null;
    }
};

const isPublicRoute = (url?: string) =>
    !!url &&
    publicRoutes.some((route) => url.includes(route));

// ===== پاک کردن توکن‌ها =====
export const clearTokens = () => {
    setCookie(TOKEN_KEY, "", -1);
    setCookie(REFRESH_TOKEN_KEY, "", -1);

    if (typeof window !== "undefined") {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(REFRESH_TOKEN_KEY);
    }
};

// ===== ذخیره توکن‌ها =====
export const saveTokens = (
    accessToken: string,
    refreshToken: string
) => {
    setCookie(TOKEN_KEY, accessToken, 30);
    setCookie(REFRESH_TOKEN_KEY, refreshToken, 60);

    // پاک کردن توکن‌های قدیمی localStorage
    if (typeof window !== "undefined") {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(REFRESH_TOKEN_KEY);
    }
};

// ===== انتقال به صفحه ورود =====
const redirectToLogin = () => {
    if (typeof window !== "undefined") {
        window.location.replace("/login");
    }
};

// ===== اینترسپتور درخواست =====
api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        // فقط Access Token خوانده می‌شود
        const token = getCookie(TOKEN_KEY);

        // جلوگیری از ارسال توکن در درخواست‌های عمومی
        if (!isPublicRoute(config.url) && token) {
            config.headers.Authorization = `Bearer ${token}`;
        } else {
            delete config.headers.Authorization;
        }

        logger.log(
            `API Request: ${config.method?.toUpperCase()} ${config.url}`,
            {
                hasToken: !!token,
            }
        );

        return config;
    },
    (error) => {
        logger.error("Request interceptor error:", error);
        return Promise.reject(error);
    }
);

// ===== اینترسپتور پاسخ =====
api.interceptors.response.use(
    (response) => {
        const url = response.config?.url || "";

        logger.log(
            `API Response: ${response.status} ${url}`
        );

        const data = response.data;

        if (isFailedResponse(data)) {
            logger.error("Response isSuccess=false:", {
                message: data.message,
                url,
            });

            return Promise.reject(
                buildApiError(
                    data,
                    "خطایی رخ داد",
                    response.status
                )
            );
        }

        return response;
    },

    async (error) => {
        const originalRequest = error?.config;

        if (
            error?.code === "ECONNABORTED" ||
            error?.message?.includes("timeout")
        ) {
            logger.error("Request timeout:", originalRequest?.url);

            return Promise.reject(
                buildApiError(
                    null,
                    "درخواست زمان‌بر بود، لطفاً دوباره تلاش کنید"
                )
            );
        }

        if (error?.message === "Network Error") {
            logger.error("Network error:", originalRequest?.url);

            return Promise.reject(
                buildApiError(
                    null,
                    "مشکل در ارتباط با سرور، لطفاً دوباره تلاش کنید"
                )
            );
        }

        if (
            error?.response?.status === 401 &&
            originalRequest &&
            !isPublicRoute(originalRequest.url)
        ) {
            logger.error("Unauthorized request:", originalRequest.url);

            clearTokens();
            redirectToLogin();

            return Promise.reject(
                buildApiError(
                    null,
                    "نشست شما منقضی شده است. لطفاً دوباره وارد شوید",
                    401
                )
            );
        }

        let errorData = error?.response?.data;

        if (isBlob(errorData)) {
            const parsed = await parseBlobError(errorData);
            errorData = parsed ?? null;
        }

        logger.error(
            `API Error: ${error?.response?.status || "unknown"}`,
            errorData || error.message
        );

        return Promise.reject(
            buildApiError(
                errorData,
                error?.message || "خطایی رخ داد",
                error?.response?.status
            )
        );
    }
);

export default api;
