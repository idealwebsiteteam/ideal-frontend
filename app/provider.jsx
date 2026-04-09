'use client'
import AntTheme from '@/config/antConfig'
import { ConfigProvider } from 'antd'
import React, { useEffect, useMemo } from 'react'
import { Provider as ReduxProvider } from 'react-redux';
import { store } from '@/redux/store'
import {
    QueryClient,
    QueryClientProvider,
} from '@tanstack/react-query'

import dynamic from 'next/dynamic';
// import { usePathname, useSearchParams } from 'next/navigation';

const VersionManager = dynamic(() => import('./versionManager'), {
    ssr: false,
    loading: () => <></>
})

// function GoogleAnalytics() {
//     const pathname = usePathname();
//     const searchParams = useSearchParams();

//     useEffect(() => {
//         const url = pathname + searchParams.toString();

//         // Send page view to Google Analytics
//         window.gtag?.('event', 'page_view', {
//             page_path: url,
//         });
//     }, [pathname, searchParams]);

//     return null;
// }

const Provider = ({ children }) => {

    const queryClient = useMemo(() => {
        return new QueryClient({
            defaultOptions: {
                queries: {
                    retry: 1,
                    refetchOnWindowFocus: false,
                },
            },
        })
    }, [])

    return (
        <ReduxProvider store={store}>
            <QueryClientProvider client={queryClient}>
                <ConfigProvider theme={AntTheme}>
                    {children}
                    <VersionManager />
                    {/* <GoogleAnalytics /> */}
                </ConfigProvider>
            </QueryClientProvider>
        </ReduxProvider>
    )
}

export default Provider

