import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const vendingMachineApi = createApi({
    reducerPath: "vendingMachineApi",

    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.VITE_API_URL,
    }),

    tagTypes: ['products' ],

    endpoints: (builder) => ({
        // GET all pizzas
        getProduct: builder.query({
            query: () => "Project05vendingmachine",
            providesTags: [ 'products'],
        }),
        createPaymentIntent: builder.mutation({
            query: ({ productId, quantity }) => ({
                url: "Project05vendingmachine/create-payment-intent",
                method: "POST",
                body: { productId, quantity },
            }),
        }),
       getOrderById: builder.query({
           query: (orderId) => `Project05vendingmachine/${orderId}`,
           providesTags: [ 'order'],
       }),
        // generate10RandomStockMovement: builder.query({
        //     query: (productId) => `Project04inventorymanagement/Generate10RandomStockMovement/${productId}`,
        //     invalidatesTags: ["stockmovement"],
        // }),
        // generate10RandomStockMovement: builder.mutation({
        //     query: (productId) => ({
        //         url: `Project04inventorymanagement/Generate10RandomStockMovement/${productId}`,
        //         method: "POST",
        //     }),
        //     invalidatesTags: ["stockmovement", "product"],
        // }),
        // createOrder: builder.mutation({
        //     query: ({productId,type,quantity}) =>
        //         ({
        //         url:`Project04inventorymanagement/order?productId=${productId}&type=${type}&quantity=${quantity}`,
        //                 method: "POST"
        //     }),
        //     invalidatesTags: ["order","stockmovement", "product"],
        // }),
        // getProductDetail: builder.query({
        //     query: (productId) => `Project04inventorymanagement/productdetail/${productId}`,
        //     providesTags: ["stockmovement", "order"],
        // }),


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
    useGetProductQuery,
    useCreatePaymentIntentMutation,
    useGetOrderByIdQuery,
    //useGetRestaurantCategoryQuery,
    //useCreatePizzaMutation,
} = vendingMachineApi;