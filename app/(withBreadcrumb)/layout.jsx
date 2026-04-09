'use client'
import React, { useEffect } from 'react'
import Breadcrumbs from '../../components/layout/breadcrumbs'

const layout = ({ children }) => {
    return (
        <div className='pt-[100px]'>
            {/* <Breadcrumbs /> */}
            {children}
        </div>
    )
}

export default layout