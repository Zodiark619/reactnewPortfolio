import { useLocation, useNavigate } from "react-router-dom";
import { Elements } from "@stripe/react-stripe-js";

import stripePromise from "../../globalProject/stripe.js";
import StripePaymentForm from "./StripePaymentForm.jsx";

function PaymentPage() {
    const navigate = useNavigate();

    const location = useLocation();
    console.log("Navigation state:", location.state);
    const clientSecret = location.state?.clientSecret;
    const orderId = location.state?.orderId;

    if (!clientSecret) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger">
                    No payment session found.
                </div>

                <button
                    className="btn btn-primary"
                    onClick={() => navigate("/" )}
                >
                    Back Home
                </button>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <div className="card">
                <div className="card-header">
                    <h4>Complete Your Payment</h4>
                </div>

                <div className="card-body">
                    <Elements
                        stripe={stripePromise}
                        options={{ clientSecret }}
                    >
                        <StripePaymentForm
                            onPaymentSuccess={() => {
                                // navigate("/" );
                                navigate(`/payment/success/${orderId}`);
                            }}
                        />
                    </Elements>
                </div>
            </div>
        </div>
    );
}

export default PaymentPage;