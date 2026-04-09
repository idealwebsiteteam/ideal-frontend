'use client'
import { useEffect } from 'react';
import { loadStateFromLocalStorage } from "@/utils/localStorageUtills";
import { useDispatch } from 'react-redux';
import { loadState as loadAuthState } from '@/redux/loginDetails/authSlice';
import { loadstate as loadDynamicCartState } from '@/redux/cartDataDeails/dynamicCartSlice';

const useLoadState = () => {
    const dispatch = useDispatch()

    useEffect(() => {
        if (typeof window !== 'undefined') {
            // const authState = loadStateFromLocalStorage('authState') || {};
            const authState = localStorage.getItem('authState') ? JSON.parse(localStorage.getItem('authState')) : {};
            const dynamicCart = localStorage.getItem('dynamicCart') ? JSON.parse(localStorage.getItem('dynamicCart')) : {};
            // const dynamicMenu = loadStateFromLocalStorage('dynamicMenu') || {};
            // const uiState = loadStateFromLocalStorage('ui') || {};

            if (authState) {
                dispatch(loadAuthState(authState))
            }

            if (dynamicCart) {
                dispatch(loadDynamicCartState(dynamicCart))
            }
        }
    }, []);
};

export default useLoadState;
