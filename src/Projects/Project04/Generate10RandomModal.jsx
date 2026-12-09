import React, { useState } from "react";
import {
     useGenerate10RandomStockMovementMutation
} from "./inventoryManagementApi.js";

const Generate10RandomModal = ({ productId }) => {
    const [showModal, setShowModal] = useState(false);
    const [selectedMovements, setSelectedMovements] = useState([]);

    const [
        generate10RandomStockMovement,
        { isLoading }
    ] = useGenerate10RandomStockMovementMutation(productId);

    const handleGenerate = async () => {
        try {
            const result =
                await generate10RandomStockMovement(productId).unwrap();

            setSelectedMovements(result);
            setShowModal(true);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <button
                className="btn btn-primary btn-sm"
                onClick={handleGenerate}
                disabled={isLoading}
            >
                {isLoading ? "Generating..." : "Generate 10 Movements"}
            </button>

            {showModal && (
                <div className="modal show d-block" tabIndex="-1">
                    <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
                        <div className="modal-content">

                            <div className="modal-header">
                                <h5 className="modal-title">
                                    Generated Stock Movements
                                </h5>

                                <button
                                    className="btn-close"
                                    onClick={() => setShowModal(false)}
                                />
                            </div>

                            <div className="modal-body">
                                <table className="table table-bordered table-hover">
                                    <thead className="table-light">
                                    <tr>
                                        <th>ID</th>
                                        <th>Type</th>
                                        <th>Quantity</th>
                                        <th>Before</th>
                                        <th>After</th>
                                        <th>Created At</th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {selectedMovements.map((item) => (
                                        <tr key={item.id}>
                                            <td>{item.id}</td>
                                            <td>
                          <span className={`badge ${
                              item.type === "StockIn"
                                  ? "bg-success"
                                  : "bg-danger"
                          }`}>
                            {item.type}
                          </span>
                                            </td>
                                            <td>{item.quantity}</td>
                                            <td>{item.quantityBefore}</td>
                                            <td>{item.quantityAfter}</td>
                                            <td>
                                                {new Date(item.createdAt).toLocaleString("en-GB")}
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="modal-footer">
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setShowModal(false)}
                                >
                                    Close
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Generate10RandomModal;