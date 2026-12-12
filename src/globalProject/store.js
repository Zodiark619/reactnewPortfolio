import { configureStore } from "@reduxjs/toolkit";
import { pizzaMenuApi } from "../Projects/Project01/pizzaMenuApi.js";
import {restaurantMenuApi} from "../Projects/Project02/restaurantMenuApi.js";
import restaurantMenuReducer from "../Projects/Project02/restaurantMenuSlice.js";
import {flazzcardApi} from "../Projects/Project03/flazzcardApi.js";
import {authApi} from "./authApi.js";
import authReducer from "./authSlice";
import {inventoryManagementApi} from "../Projects/Project04/inventoryManagementApi.js";
import {vendingMachineApi} from "../Projects/Project05/vendingMachineApi.js";
export const store = configureStore({
    reducer: {
        [pizzaMenuApi.reducerPath]: pizzaMenuApi.reducer,
        [restaurantMenuApi.reducerPath]: restaurantMenuApi.reducer,
        restaurantMenu:restaurantMenuReducer,
        [flazzcardApi.reducerPath]: flazzcardApi.reducer,
        [authApi.reducerPath]: authApi.reducer,
        auth:authReducer,
        [inventoryManagementApi.reducerPath]: inventoryManagementApi.reducer,
        [vendingMachineApi.reducerPath]: vendingMachineApi.reducer,

    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(pizzaMenuApi.middleware,restaurantMenuApi.middleware,
            flazzcardApi.middleware,authApi.middleware,inventoryManagementApi.middleware,
            vendingMachineApi.middleware),
});