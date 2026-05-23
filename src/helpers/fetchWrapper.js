import {globalTriggerError} from "@/ErrorBoundary/error-boundary";
import {clearCookie, getCookie} from "./common";

let trigger = false;
const debounceInterval = 1000;
let debounceTimeout;
async function safeFetch(url, requestOptions) {
    try {
        const response = await fetch(url, requestOptions);
        const handled = await handleResponse(response);
        return handled;
    } catch (error) {
        if (globalTriggerError) {
            globalTriggerError(error);
        } else {
            console.error("Unhandled fetch error:", error);
        }
        throw error;
    }
}

function debounceFetch(url, requestOptions) {
    if (debounceTimeout) {
        clearTimeout(debounceTimeout);
    }

    return new Promise(resolve => {
        debounceTimeout = setTimeout(() => {
            safeFetch(url, requestOptions).then(res => {
                resolve(handleResponse(res));
            });
        }, debounceInterval);
    });
}

function handleResponse(response) {
    if (response.status === 401 && !trigger && getCookie(process.env.NEXT_PUBLIC_TOKEN_COOKIE)) {
        trigger = true;
        clearCookie(process.env.NEXT_PUBLIC_TOKEN_COOKIE);
        window.location.reload();
    }
    return response;
}
function get(url, debounce = false) {
    const headers = {
        "X-path": window.location.pathname,
        "Content-Type": "application/json",
        authorization: `Bearer ${getCookie(process.env.NEXT_PUBLIC_TOKEN_COOKIE)}`,
    };
    const requestOptions = {
        method: "GET",
        headers,
    };
    if (debounce) return debounceFetch(url, requestOptions);
    return safeFetch(url, requestOptions);
}

function post(url, body, debounce = false) {
    const headers = {
        "X-path": window.location.pathname,
        "Content-Type": "application/json",
        authorization: `Bearer ${getCookie(process.env.NEXT_PUBLIC_TOKEN_COOKIE)}`,
    };

    const requestOptions = {
        method: "POST",
        headers,
        body: JSON.stringify(body),
    };

    if (debounce) return debounceFetch(url, requestOptions);
    return safeFetch(url, requestOptions);
}

function upload(url, method, body, debounce = false) {
    const headers = {
        "X-path": window.location.pathname,
        // 'Content-Type': 'multipart/form-data',
        authorization: `Bearer ${getCookie(process.env.NEXT_PUBLIC_TOKEN_COOKIE)}`,
    };

    const requestOptions = {
        method: method === "POST" ? "POST" : "PUT",
        headers,
        // body: JSON.stringify(body),
        body,
    };
    if (debounce) return debounceFetch(url, requestOptions);
    return safeFetch(url, requestOptions);
}

function put(url, body, debounce = false) {
    const headers = {
        "X-path": window.location.pathname,
        "Content-Type": "application/json",
        authorization: `Bearer ${getCookie(process.env.NEXT_PUBLIC_TOKEN_COOKIE)}`,
    };
    const requestOptions = {
        method: "PUT",
        headers,
        body: JSON.stringify(body),
    };
    if (debounce) return debounceFetch(url, requestOptions);
    return safeFetch(url, requestOptions);
}

function _delete(url, body, debounce = false) {
    const headers = {
        "X-path": window.location.pathname,
        "Content-Type": "application/json",
        authorization: `Bearer ${getCookie(process.env.NEXT_PUBLIC_TOKEN_COOKIE)}`,
    };
    const requestOptions = {
        method: "DELETE",
        headers,
        body: JSON.stringify(body),
    };
    if (debounce) return debounceFetch(url, requestOptions);
    return safeFetch(url, requestOptions);
}

function patch(url, body, debounce = false) {
    const headers = {
        "X-path": window.location.pathname,
        "Content-Type": "application/json",
        authorization: `Bearer ${getCookie(process.env.NEXT_PUBLIC_TOKEN_COOKIE)}`,
    };
    const requestOptions = {
        method: "PATCH",
        headers,
        body: JSON.stringify(body),
    };
    if (debounce) return debounceFetch(url, requestOptions);
    return safeFetch(url, requestOptions);
}

export const Fetch = {
    get,
    post,
    put,
    delete: _delete,
    patch,
    upload,
};
