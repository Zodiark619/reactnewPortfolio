import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const flazzcardApi = createApi({
    reducerPath: "flazzcardApi",

    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.VITE_API_URL,
    }),

    tagTypes: ["Flazzcard" ],

    endpoints: (builder) => ({
        // GET all pizzas
        getFlazzcard: builder.query({
            query: () => "Project03Flazzcard",
            providesTags: ["Flazzcard"],
        }),
        // getRestaurantCategory: builder.query({
        //     query: () => "RestaurantMenu/Category",
        //     providesTags: ["Category"],
        // }),

        // // GET pizza by ID
        // getPizzaById: builder.query({
        //     query: (id) => `pizza/${id}`,
        //     providesTags: (result, error, id) => [
        //         { type: "Pizza", id },
        //     ],
        // }),
        //
        // // POST pizza
        // createPizza: builder.mutation({
        //     query: (newPizza) => ({
        //         url: "pizza",
        //         method: "POST",
        //         body: newPizza,
        //     }),
        //     invalidatesTags: ["Pizza"],
        // }),
        //
        // // PUT pizza
        // updatePizza: builder.mutation({
        //     query: ({ id, ...updatedPizza }) => ({
        //         url: `pizza/${id}`,
        //         method: "PUT",
        //         body: updatedPizza,
        //     }),
        //     invalidatesTags: ["Pizza"],
        // }),
        //
        // // DELETE pizza
        // deletePizza: builder.mutation({
        //     query: (id) => ({
        //         url: `pizza/${id}`,
        //         method: "DELETE",
        //     }),
        //     invalidatesTags: ["Pizza"],
        // }),
    }),
});

// Automatically generated hooks
export const {
    useGetFlazzcardQuery,
    //useGetRestaurantCategoryQuery,
    //useCreatePizzaMutation,
} = flazzcardApi;