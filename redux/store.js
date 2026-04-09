import { configureStore, combineReducers } from "@reduxjs/toolkit";
import authSlice from "@/redux/loginDetails/authSlice";
import dynamicMenuSlice from '@/redux/dynamicMenuDetail/dynamicMenuSlice'
import dynamicCartSlice from '@/redux/cartDataDeails/dynamicCartSlice'
import uiSlice from "./uiSlice";

const rootReducer = combineReducers({
    auth: authSlice,
    dynamicMenu: dynamicMenuSlice,
    dynamicCart: dynamicCartSlice,
    ui: uiSlice,
});

const store = configureStore({
    reducer: rootReducer,
    devTools: true,
});



export { store };
