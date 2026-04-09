'use client'
import React, { useEffect, useState } from 'react'
import { Breadcrumb } from 'antd'
import { HomeOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BreadcrumbItem from 'antd/es/breadcrumb/BreadcrumbItem';
function Breadcrumbs() {
    const [pathval, setPathVal] = useState([])
    const pathName = usePathname()
    const splitPath = pathName.split('/')?.filter(item => item !== '')?.map(val => ({ url: pathName, path: val }))
    const [pathObject] = splitPath;


    useEffect(() => {

        if (pathName !== '/signin') {
            setPathVal([{ url: '/', path: 'Home' }, pathObject])
        } else {
            setPathVal([pathObject])
        }

    }, [pathName])


    return (
        <div className='bg-[#F2F4F5] py-10'>
            <div className="container">
                <Breadcrumb
                    separator=">" >

                    {pathval?.length > 1 ? <Link href='/'><HomeOutlined /></Link> : <></>}
                    {" "}

                    {
                        pathval?.length > 0 ?
                            pathval?.map((item, index) => (

                                <BreadcrumbItem key={index}>
                                    <Link href={item?.url}>{item?.path}</Link>
                                </BreadcrumbItem>
                            ))
                            :
                            <></>
                    }
                </Breadcrumb>
            </div>
        </div>
    )
}

export default Breadcrumbs