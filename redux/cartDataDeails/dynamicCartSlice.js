import { saveStateToLocalStorage } from "@/utils/localStorageUtills";
import { createSlice } from "@reduxjs/toolkit";

// const items
const initialState = {
    cartData: [],
    radioValue: null
}
const saveAuthState = (state) => {
    saveStateToLocalStorage('dynamicCart', {
        ...state
    })
}
// const storedChip = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('items')) || [] : [];

const dynamicCartSlice = createSlice({
    name: 'dynamicCart',
    initialState,
    reducers: {
        mainCartData: (state, action) => {
            state.cartData = action?.payload

            saveAuthState(state)
        },
        updateRadioValue: (state, action) => {
            state.radioValue = action.payload

            saveAuthState(state)
        },
        loadstate: (state, action) => {
            return {
                ...state,
                ...action.payload
            }
        }

    },
})

export const { mainCartData, updateRadioValue, loadstate } = dynamicCartSlice.actions
export default dynamicCartSlice.reducer;