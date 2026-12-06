
import { createSlice } from "@reduxjs/toolkit";

const initialState = {

        items: []
};

const restaurantMenuSlice = createSlice({
    name: "restaurantMenu",
    initialState,

    reducers: {
        addOrder: (state, action) => {
            const existingItem = state.items.find(
                item => item.id === action.payload.id
            );

            if (existingItem) {
                existingItem.quantity += action.payload.quantity;
            } else {
                state.items.push(action.payload);
            }
        },
        removeOrder: (state, action) => {
            state.items = state.items.filter(
                item => item.id !== action.payload.id
            );
        },
        resetOrder: () => initialState,
    },
});

export const { addOrder,
    removeOrder,
    resetOrder } = restaurantMenuSlice.actions;

export default restaurantMenuSlice.reducer;
