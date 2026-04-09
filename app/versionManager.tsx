'use client'
import React, { useEffect } from 'react'

const VersionManager = () => {
    const currentVersion = '2.0.0'
    useEffect(() => {
        const localVersion = localStorage.getItem('version')
        if (currentVersion) {
            if (currentVersion != localVersion) {
                localStorage.removeItem('dynamicCart')
                localStorage.removeItem('token')
                localStorage.removeItem('authState')
                localStorage.setItem('version', currentVersion)
            }
        } else {
            localStorage.removeItem('dynamicCart')
            localStorage.removeItem('token')
            localStorage.removeItem('authState')
        }
    }, [])
    return (
        <></>
    )
}

export default VersionManager