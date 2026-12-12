// import { useParams } from "react-router-dom";
// import { useGetOrderByIdQuery } from "./vendingMachineApi";
// import {useEffect, useState} from "react";
//
// function PaymentSuccessPage() {
//     const { orderId } = useParams();
//     const [showQR, setShowQR] = useState(false);
//     const [pollingInterval, setPollingInterval] = useState(3000);
//
//     const {
//         data: order,
//         isLoading,
//         isError
//     } = useGetOrderByIdQuery(orderId, {
//         pollingInterval,
//         skipPollingIfUnfocused: true
//     });
//
//     useEffect(() => {
//         if (order?.status === "Paid") {
//             setPollingInterval(0);
//         }
//     }, [order]);
//
//     if (isLoading) {
//         return <p>Loading order...</p>;
//     }
//
//     if (isError) {
//         return <p>Failed to load order.</p>;
//     }
//
//     if (order?.status !== "Paid") {
//         return <h3>Payment processing... Please wait.</h3>;
//     }
//
//     return (
//         <div className="container mt-5">
//             <h2 className="text-success">
//                 Payment Successful!
//             </h2>
//
//             <p>Order ID: {order.orderId}</p>
//             <p>Product: {order.productName}</p>
//             <p>Price: ${order.productPrice}</p>
//             <p>Quantity: {order.quantity}</p>
//             <p>Total: ${order.totalPrice}</p>
//             <p>Status: {order.status}</p>
//         </div>
//     );
// }
//
// export default PaymentSuccessPage;
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useGetOrderByIdQuery } from "./vendingMachineApi";
import CheckoutModal from "./CheckoutModal";

function PaymentSuccessPage() {
    const { orderId } = useParams();
    const [showQR, setShowQR] = useState(false);

    const {
        data: order,
        isLoading,
        isError
    } = useGetOrderByIdQuery(orderId, {
        pollingInterval: 3000,
        skipPollingIfUnfocused: true
    });

    if (isLoading) return <p>Loading order...</p>;
    if (isError) return <p>Failed to load order.</p>;

    if (order?.status !== "Paid") {
        return <h3>Payment processing... Please wait.</h3>;
    }

    return (
        <div className="container mt-5">
            <h2 className="text-success">
                Payment Successful!
            </h2>

            <p>Order ID: {order.orderId}</p>
            <p>Product: {order.productName}</p>
            <p>Quantity: {order.quantity}</p>
            <p>Total: {order.totalPrice}</p>
            <p>Status: {order.status}</p>

            <button
                className="btn btn-primary"
                onClick={() => setShowQR(true)}
            >
                Show QR Code
            </button>

            <CheckoutModal
                show={showQR}
                onClose={() => setShowQR(false)}
                order={order}
            />
        </div>
    );
}

export default PaymentSuccessPage;