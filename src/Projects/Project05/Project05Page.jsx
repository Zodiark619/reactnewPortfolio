
import { useState } from "react";
import {useCreatePaymentIntentMutation, useGetProductQuery} from "./vendingMachineApi.js";
import stripePromise from "../../globalProject/stripe.js";
import {Elements} from "@stripe/react-stripe-js";
import StripePaymentForm from "./StripePaymentForm.jsx";
import {useNavigate} from "react-router-dom";
function Product05Page() {
    const navigate = useNavigate();
    const { data: products, isLoading, isError } = useGetProductQuery();
    const [
        createPaymentIntent,
        { isLoading: isPaymentLoading }
    ] = useCreatePaymentIntentMutation();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
   // const [clientSecret, setClientSecret] = useState(null);
    const handleSelectProduct = (product) => {
        setSelectedProduct(product);
        setQuantity(1);
    };

    const handleBuy = async() => {
        if (!selectedProduct) return;
        console.log("SELECTEDPRODUCT:", selectedProduct.id);
        console.log("QUANTITY:", quantity);
        try {
            const result = await createPaymentIntent({
                productId: selectedProduct.id,
                quantity: quantity,
            }).unwrap();

            console.log("Payment Intent ID:", result.paymentIntentId);
            console.log("Client Secret:", result.clientSecret);
            // After creating Payment Intent:
            navigate("/payment", {
                state: {
                    clientSecret: result.clientSecret,
                orderId: result.orderId
                }
            });
            //setClientSecret(result.clientSecret);



            // Next: initialize payment confirmation
        } catch (error) {
            console.error("Payment initialization failed:", error);
        }
    };

    if (isLoading) {
        return <div className="text-center mt-5">Loading products...</div>;
    }

    if (isError) {
        return <div className="alert alert-danger">Failed to load products.</div>;
    }

    return (
        <div className="container py-4">
            <h2 className="mb-4">Vending Machine</h2>

            {/* Product List */}
            <div className="row g-4">
                {products?.map((product) => (
                    <div className="col-md-4 col-sm-6" key={product.id}>
                        <div
                            onClick={() => handleSelectProduct(product)}
                            className={`card h-100 ${
    selectedProduct?.id === product.id
        ? "border-primary border-3 bg-light"
        : ""
}`}
                            style={{ cursor: "pointer" }}
                        >
                            <div className="card-body">
                                <h5 className="card-title">
                                    {product.name}
                                </h5>

                                <p className="card-text">
                                    Price: ${product.price.toFixed(2)}
                                </p>

                                <p className="card-text">
                                    Stock: {product.stock}
                                </p>

                                <button
                                    type="button"
                                    className="btn btn-outline-primary w-100"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleSelectProduct(product);
                                    }}
                                >
                                    Select Product
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Selected Product */}
            {selectedProduct && (
                <div className="card mt-5">
                    <div className="card-header bg-primary text-white">
                        Selected Product
                    </div>

                    <div className="card-body">
                        <h4 className="card-title">
                            {selectedProduct.name}
                        </h4>

                        <p>
                            Price: ${selectedProduct.price.toFixed(2)}
                        </p>

                        {/* Quantity */}
                        <div className="d-flex align-items-center gap-3 mb-3">
                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                disabled={quantity <= 1}
                                onClick={() =>
                                    setQuantity((q) => Math.max(1, q - 1))
                                }
                            >
                                -
                            </button>

                            <span className="fw-bold">{quantity}</span>

                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                disabled={quantity >= selectedProduct.stock}
                                onClick={() => setQuantity((q) => q + 1)}
                            >
                                +
                            </button>
                        </div>

                        {/* Total */}
                        <h5 className="mb-3">
                            Total: $
                            {(selectedProduct.price * quantity).toFixed(2)}
                        </h5>

                        {/* Buy */}
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={handleBuy}
                            disabled={isPaymentLoading ||selectedProduct.stock <= 0}
                        >
                            {isPaymentLoading ? "Initializing Payment..." : "Buy Now"}
                        </button>
                    </div>
                </div>
            )}
            {/*{clientSecret && (*/}
            {/*    <div className="card mt-4">*/}
            {/*        <div className="card-header">*/}
            {/*            Payment*/}
            {/*        </div>*/}

            {/*        <div className="card-body">*/}
            {/*            <Elements*/}
            {/*                stripe={stripePromise}*/}
            {/*                options={{ clientSecret }}*/}
            {/*            >*/}
            {/*                <StripePaymentForm />*/}
            {/*            </Elements>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*)}*/}
        </div>
    );
}

export default Product05Page;
 