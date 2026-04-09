import { createSlice } from "@reduxjs/toolkit";
import { saveStateToLocalStorage, removeStateToLocalStorage } from '@/utils/localStorageUtills'
const initialState = {
    isAuthenticated: false,
    loginData: null,
    routeData: '',
    phoneVerify: false,
    emailVerify: false,
    token: ''
}

// const saveAuthState = (state) => {
//     console.log("authstate called")
//     saveStateToLocalStorage('authState', {
//         ...state
//     })
// }

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action) => {
            state.isAuthenticated = true;
            state.loginData = {
                ...state.loginData,
                ...action?.payload?.data
            };
            if (action?.payload?.data?.hasOwnProperty('is_verified_mobile')) {
                state.phoneVerify = action?.payload?.data?.is_verified_mobile == 1 ? true : false;
            }
            if (action?.payload?.data?.hasOwnProperty('is_verified_email')) {
                state.emailVerify = action?.payload?.data?.is_verified_email == 1 ? true : false;
            }
            state.token = action?.payload?.token;
            // saveAuthState(state)
            saveStateToLocalStorage('authState', {
                ...state
            })
            console.log("authstate saved")
        },

        logout: (state) => {
            state.isAuthenticated = false;
            state.loginData = null;
            state.phoneVerify = false;
            state.emailVerify = false;
            state.token = null;
            removeStateToLocalStorage('authState')
        },
        routeUrl: (state, action) => {
            state.routeData = action?.payload
            // saveAuthState(state)
            saveStateToLocalStorage('authState', {
                ...state
            })
        },
        loadState: (state, action) => {
            return {
                ...state, ...action.payload
            }
        }
    }
})

export const { login, logout, routeUrl, loadState } = authSlice.actions;
export default authSlice.reducer; // Exporting the reducer separately
// export default authSlice
