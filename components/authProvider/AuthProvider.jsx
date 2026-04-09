'use client'
import { SessionProvider } from "next-auth/react";
import React from "react";
import useLoadState from '@/hooks/useLoadState'
const AuthProvider = ({ children }) => {
    useLoadState();

    return (
        // <SessionProvider>
        children
        // </SessionProvider>
    )
}

export default AuthProvider