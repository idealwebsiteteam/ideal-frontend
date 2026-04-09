'use client'
import React from "react";
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '@/redux/loginDetails/authSlice'
import { useRouter } from 'next/navigation'

const LoginMessage = () => {
    const dispatch = useDispatch()
    const router = useRouter()

    const handleLogout = (type) => {
        dispatch(logout())
        localStorage.setItem('tabKey', type)
        localStorage.removeItem('token');
        router.push('/signin')
    }
    return (
        <>
            <div style={{ paddingTop: "200px" }}>
                <h3>
                    To log in from another account, you must first log out from the current account.
                </h3>
                <button onClick={() => handleLogout('1')}>Logout</button>
            </div>
        </>
    )
}

export default LoginMessage;