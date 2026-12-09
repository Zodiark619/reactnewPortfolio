
import { useDispatch, useSelector } from "react-redux";
import StepperComponent from "./StepperComponent.jsx";
import { removeOrder, resetOrder } from "./restaurantMenuSlice.js";
import {ToDollar, Total} from "../../globalProject/utils.js";
import {useState} from "react";
import CheckoutModal from "./CheckoutModal.jsx";

function Project02Page() {
    const dispatch = useDispatch();
    const items = useSelector(
        state => state.restaurantMenu.items
    );
    const total=Total(items)

    const handleRemove = (id) => {
        dispatch(removeOrder(id));
    };

    const handleReset = () => {
        dispatch(resetOrder());
    };
    const [showCheckout, setShowCheckout] = useState(false);
    return (
        <>
            <div className="container mt-5">
                <StepperComponent />
            </div>
            {/* Total */}
            {items.length > 0 && (
                <>
            <div className="container mt-4">
                <h2>Order Summary</h2>

                {items.map(x => (
                    <div
                        key={x.id}
                        className="d-flex justify-content-between align-items-center mb-2"
                    >
                        <div>

                        <p className="mb-0">
                            {x.name} x {x.quantity} =  {ToDollar(x.price*x.quantity)}
                        </p>


                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleRemove(x.id)}
                        >
                            Remove
                        </button>
                        </div>


                    </div>
                ))}

                {items.length > 0 && (
                    <button
                        className="btn btn-warning mt-3"
                        onClick={handleReset}
                    >
                        Reset Orders
                    </button>
                )}
            </div>



                    <div className="border-top mt-4 pt-3">
                        <div className="d-flex justify-content-between align-items-center">
                            <h4>Total:</h4>

                            <h3 className="text-success">
                                {ToDollar(total)}
                            </h3>
                        </div>

                        {/* Checkout Button */}

                        <button
                            className="btn btn-success btn-lg w-100 mt-3"
                            onClick={() => setShowCheckout(true)}
                            disabled={items.length === 0}
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                </>

            )}


            {/* Checkout Modal */}
            <CheckoutModal
                show={showCheckout}
                onClose={() => setShowCheckout(false)}
                items={items}
                total={total}
            />

        </>
    );
}

export default Project02Page;
