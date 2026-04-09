"use client"
import Link from "next/link";
import { useEffect } from "react";

const TransactionCancelPage = () => {
    // useEffect(() => {
    //     // Replace the current history entry with itself to remove the previous route
    //     window.history.replaceState(null, "");
    // }, []);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full text-center">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="mx-auto mb-4 text-red-500"
                    width="64"
                    height="64"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
                <h1 className="text-2xl font-bold mb-4 text-gray-800">
                    Transaction Cancelled
                </h1>
                <p className="text-gray-600 mb-6">
                    Your transaction could not be completed.
                    This might be due to cancellation or a processing error.
                </p>
                <Link
                    href='/'
                    className="flex items-center justify-center w-full bg-brand-primary text-white px-6 py-3 rounded hover:bg-brand-primary transition"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="mr-2"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                        <polyline points="9 22 9 12 15 12 15 22"></polyline>
                    </svg>
                    Return to Home
                </Link>
            </div>
        </div>
    );
};

export default TransactionCancelPage;