
import React, { useState } from "react";
import { useCreateOrderMutation } from "./inventoryManagementApi";

const CreateOrderModal = ({ productId, show, onClose }) => {
  const [type, setType] = useState("StockIn");
  const [quantity, setQuantity] = useState(1);

  const [createOrder, { isLoading }] = useCreateOrderMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createOrder({
        productId,
        type,
        quantity: Number(quantity),
      }).unwrap();

      setQuantity(1);
      setType("StockIn");
      onClose();
    } catch (error) {
      console.error("Failed to create order:", error);
    }
  };

  if (!show) return null;

  return (
    <div className="modal show d-block" tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">

          <form onSubmit={handleSubmit}>
            <div className="modal-header">
              <h5 className="modal-title">Create Order</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
              />
            </div>

            <div className="modal-body">

              <div className="mb-3">
                <label className="form-label">Order Type</label>
                <select
                  className="form-select"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="StockIn">Stock In</option>
                  <option value="StockOut">Stock Out</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Quantity</label>
                <input
                  type="number"
                  className="form-control"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                />
              </div>

            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={isLoading || Number(quantity) < 1}
              >
                {isLoading ? "Creating..." : "Create Order"}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default CreateOrderModal;
