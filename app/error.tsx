"use client"; // Error components must be client components

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
    useEffect(() => {
        console.error("Error:", error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center h-screen text-center">
            <h1 className="text-4xl font-bold text-red-600">Something went wrong!</h1>
            <p className="mt-2 text-lg">{error.message || "An unexpected error occurred."}</p>
            <button
                onClick={() => reset()} // Try recovering
                className="mt-4 px-4 py-2 bg-brand-primary text-white rounded-lg"
            >
                Try Again
            </button>
            <a href="/" className="mt-2 text-brand-primary underline">
                Go Home
            </a>
        </div>
    );
}