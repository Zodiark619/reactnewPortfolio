import { configureStore } from "@reduxjs/toolkit";
import { pizzaMenuApi } from "./Projects/Project01/pizzaMenuApi.js";
import {restaurantMenuApi} from "./Projects/Project02/restaurantMenuApi.js";
import restaurantMenuReducer from "./Projects/Project02/restaurantMenuSlice.js";

export const store = configureStore({
    reducer: {
        [pizzaMenuApi.reducerPath]: pizzaMenuApi.reducer,
        [restaurantMenuApi.reducerPath]: restaurantMenuApi.reducer,
        restaurantMenu:restaurantMenuReducer
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(pizzaMenuApi.middleware,restaurantMenuApi.middleware),
});