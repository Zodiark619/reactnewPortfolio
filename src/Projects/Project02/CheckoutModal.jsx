
import { QRCodeSVG } from "qrcode.react";
import {ToDollar} from "../../globalProject/utils.js";

function CheckoutModal({ show, onClose, items, total }) {
    if (!show) return null;

    const orderData = {
        items: items.map(x => ({
            id: x.id,
            name: x.name,
            price: x.price,
            quantity: x.quantity
        })),
        total: total
    };

    const qrValue = JSON.stringify(orderData);

    return (
        <div
            className="modal show d-block"
            tabIndex="-1"
            role="dialog"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                    <div className="modal-header">
                        <h5 className="modal-title">
                            Checkout
                        </h5>

                        <button
                            type="button"
                            className="btn-close"
                            onClick={onClose}
                        />
                    </div>

                    <div className="modal-body text-center">

                        <h5>Scan QR Code</h5>

                        <p className="text-muted">
                            Scan this QR code to retrieve your order.
                        </p>

                        <QRCodeSVG
                            value={qrValue}
                            size={220}
                            level="M"
                        />

                        <h4 className="mt-4">
                            Total: {ToDollar(total)}
                        </h4>

                    </div>

                    <div className="modal-footer">
                        <button
                            className="btn btn-secondary"
                            onClick={onClose}
                        >
                            Close
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default CheckoutModal;
