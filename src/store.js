import { configureStore } from "@reduxjs/toolkit";
import { pizzaMenuApi } from "./Projects/Project01/pizzaMenuApi.js";

export const store = configureStore({
    reducer: {
        [pizzaMenuApi.reducerPath]: pizzaMenuApi.reducer,
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(pizzaMenuApi.middleware),
});