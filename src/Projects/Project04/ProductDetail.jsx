
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import {useGetProductDetailQuery} from "./inventoryManagementApi.js";
import {ToLocaleDate} from "../../globalProject/utils.js";
import Generate10RandomModal from "./Generate10RandomModal.jsx";
import CreateOrderModal from "./CreateOrderModal.jsx";

const ProductDetail = () => {
    const { id } = useParams();
    const [showOrderModal, setShowOrderModal] = useState(false);

    const [activeTab, setActiveTab] = useState("movement");
const {data,isLoading,
    isError,
    error}=useGetProductDetailQuery(id);
    if (isLoading) {
        return <div className="container py-4">Loading product detail...</div>;
    }

    if (isError) {
        return (
            <div className="alert alert-danger">
                Failed to load product detail: {error?.message}
            </div>
        );
    }

    if (!data) {
        return <div className="alert alert-info">No product detail data available.</div>;
    }


    return (
        <div className="container-fluid py-4">

            {/* Header */}
            <div className="mb-4">
                <button
                    className="btn btn-outline-secondary btn-sm mb-3"
                    onClick={() => window.history.back()}
                >
                    <i className="bi bi-arrow-left"></i> Back
                </button>

                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <h3>{data.name}</h3>
                        <p className="text-muted mb-0">
                            Product ID: {id}
                        </p>
                    </div>

                    <div>
                        <Generate10RandomModal productId={id} />
                    </div>
          {/*          <span className="badge bg-success fs-6">*/}
          {/*  In Stock*/}
          {/*</span>*/}
                </div>
            </div>

            {/* Summary Cards */}
            <div className="row g-3 mb-4">

                <div className="col-md-3">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <p className="text-muted mb-1">Current Stock</p>
                            <h3 className="text-primary">
                                {data.quantity}
                            </h3>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <p className="text-muted mb-1">Total Stock In</p>
                            <h3 className="text-success">
                                {data.totalStockIn}
                            </h3>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <p className="text-muted mb-1">Total Stock Out</p>
                            <h3 className="text-danger">
                                {data.totalStockOut}
                            </h3>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <p className="text-muted mb-1">Total Orders</p>
                            <h3>{data.totalOrders}</h3>
                        </div>
                    </div>
                </div>

            </div>

            {/* Product Information */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-header bg-white py-3">
                    <h5 className="mb-0">Product Information</h5>
                </div>

                <div className="card-body">
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <small className="text-muted">Product Name</small>
                            <p className="fw-semibold">{data.name}</p>
                        </div>

                        {/*<div className="col-md-6 mb-3">*/}
                        {/*    <small className="text-muted">Category</small>*/}
                        {/*    <p className="fw-semibold">{da.category}</p>*/}
                        {/*</div>*/}

                        <div className="col-md-6">
                            <small className="text-muted">Product ID</small>
                            <p className="fw-semibold">{data.id}</p>
                        </div>

                        <div className="col-md-6">
                            <small className="text-muted">Current Quantity</small>
                            <p className="fw-semibold">{data.quantity}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="card border-0 shadow-sm">

                <div className="card-header bg-white">
                    <ul className="nav nav-tabs card-header-tabs">

                        <li className="nav-item">
                            <button
                                className={`nav-link ${activeTab === "movement" ? "active" : ""}`}
                                onClick={() => setActiveTab("movement")}
                            >
                                Inventory Movement
                            </button>
                        </li>

                        <li className="nav-item">
                            <button
                                className={`nav-link ${activeTab === "orders" ? "active" : ""}`}
                                onClick={() => setActiveTab("orders")}
                            >
                                Order History
                            </button>
                        </li>

                    </ul>
                </div>

                <div className="card-body">

                    {/* Inventory Movement */}
                    {activeTab === "movement" && (
                        <>
                            <h5 className="mb-3">Inventory Movement History</h5>

                            <div className="table-responsive">
                                <table className="table table-hover align-middle">

                                    <thead className="table-light">
                                    <tr>
                                        <th>ID</th>
                                        <th>Date</th>
                                        <th>Movement Type</th>
                                        <th className="text-end">Quantity</th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {data.movements.map((item) => (
                                        <tr key={item.id}>
                                            <td>{item.id}</td>
                                            <td>{ToLocaleDate(item.createdAt)}</td>
                                            <td>
                          <span className={`badge ${
                              item.type === "StockIn"
                                  ? "bg-success"
                                  : "bg-danger"
                          }`}>
                            {item.type}
                          </span>
                                            </td>
                                            <td className="text-end">
                                                {item.type === "StockIn" ? "+" : "-"}
                                                {item.quantity}
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>

                                </table>
                            </div>
                        </>
                    )}

                    {/* Order History */}
                    {activeTab === "orders" && (
                        <>
                            <div>

                            <h5 className="mb-3">Order History</h5>
                                <button
                                    className="btn btn-primary"
                                    onClick={() => setShowOrderModal(true)}
                                >
                                    Create Order
                                </button>
                                <CreateOrderModal
                                    productId={id}
                                    show={showOrderModal}
                                    onClose={() => setShowOrderModal(false)}
                                />

                            </div>
                            <div className="table-responsive">
                                <table className="table table-hover align-middle">

                                    <thead className="table-light">
                                    <tr>
                                        <th>Order Number</th>
                                        <th>Date</th>
                                        <th className="text-end">Quantity</th>
                                      <th>Type</th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {data.orders.map((item) => (
                                        <tr key={item.id}>
                                            <td>{item.id}</td>
                                            <td>{ToLocaleDate(item.createdAt)}</td>
                                            <td className="text-end">
                                                {item.quantity}
                                            </td>
                                            <td>
                          <span className={`badge ${
                              item.type === "StockIn"
                                  ? "bg-success"
                                  : "bg-danger"
                          }`}>
                            {item.type}
                          </span>
                                            </td>
                          {/*                  <td>*/}
                          {/*<span className={`badge ${*/}
                          {/*    item.status === "Completed"*/}
                          {/*        ? "bg-success"*/}
                          {/*        : "bg-warning text-dark"*/}
                          {/*}`}>*/}
                          {/*  {item.status}*/}
                          {/*</span>*/}
                          {/*                  </td>*/}
                                        </tr>
                                    ))}
                                    </tbody>

                                </table>
                            </div>
                        </>
                    )}

                </div>
            </div>

        </div>
    );
};

export default ProductDetail;
