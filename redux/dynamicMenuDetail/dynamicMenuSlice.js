import { saveStateToLocalStorage } from "@/utils/localStorageUtills";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    menuData: null
}

const dynamicMenuSlice = createSlice({
    name: 'dynamicMenu',
    initialState,
    reducers: {
        mainMenu: (state, action) => {
            state.menuData = action?.payload?.data

            saveStateToLocalStorage('dynamicMenu', state)
        }
    },
})

export const { mainMenu } = dynamicMenuSlice.actions
export default dynamicMenuSlice.reducer;