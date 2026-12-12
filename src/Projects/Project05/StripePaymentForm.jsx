
import {
    PaymentElement,
    useStripe,
    useElements
} from "@stripe/react-stripe-js";

import { useState } from "react";

function StripePaymentForm({ onPaymentSuccess }) {
    const stripe = useStripe();
    const elements = useElements();

    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) return;

        setLoading(true);
        setErrorMessage("");

        const { error, paymentIntent } = await stripe.confirmPayment({
            elements,
            redirect: "if_required"
        });

        setLoading(false);

        if (error) {
            setErrorMessage(error.message);
            return;
        }

        if (paymentIntent?.status === "succeeded") {
            onPaymentSuccess();
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <PaymentElement />

            {errorMessage && (
                <div className="alert alert-danger mt-3">
                    {errorMessage}
                </div>
            )}

            <button
                type="submit"
                className="btn btn-primary mt-3"
                disabled={!stripe || loading}
            >
                {loading ? "Processing..." : "Pay Now"}
            </button>
        </form>
    );
}

export default StripePaymentForm;