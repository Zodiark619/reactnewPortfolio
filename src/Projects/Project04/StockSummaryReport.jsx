
import React, {useState} from "react";
import {useGetStockSummaryReportQuery} from "./inventoryManagementApi.js";
import {useNavigate} from "react-router-dom";

const StockSummaryReport = () => {

const navigate=useNavigate()

const {data:report,isLoading,
    isError,
    error}=useGetStockSummaryReportQuery()
    if (isLoading) {
        return <div className="container py-4">Loading report...</div>;
    }

    if (isError) {
        return (
            <div className="alert alert-danger">
                Failed to load report: {error?.message}
            </div>
        );
    }

    if (!report) {
        return <div className="alert alert-info">No report data available.</div>;
    }
    return (
        <div className="container-fluid py-4">

            {/* Page Header */}
            <div className="mb-4">
                <h3>Stock Summary Report</h3>
                <p className="text-muted">
                    Overview of current inventory stock
                </p>
            </div>

            {/* Summary Cards */}
            <div className="row g-3 mb-4">

                {/* Total Products */}
                <div className="col-md-6">
                    <div className="card shadow-sm border-0">
                        <div className="card-body">
                            <h6 className="text-muted">
                                Total Products
                            </h6>

                            <h2 className="text-primary">
                                {report.totalProducts}
                            </h2>

                            <small className="text-muted">
                                Registered products
                            </small>
                        </div>
                    </div>
                </div>

                {/* Total Quantity */}
                <div className="col-md-6">
                    <div className="card shadow-sm border-0">
                        <div className="card-body">
                            <h6 className="text-muted">
                                Total Quantity
                            </h6>

                            <h2 className="text-success">
                                {report.totalQuantity}
                            </h2>

                            <small className="text-muted">
                                Units in stock
                            </small>
                        </div>
                    </div>
                </div>

            </div>

            {/* Product Stock Table */}
            <div className="card shadow-sm border-0">

                <div className="card-header bg-white py-3">
                    <h5 className="mb-0">
                        Product Stock Details
                    </h5>
                </div>

                <div className="card-body">

                    <div className="table-responsive">
                        <table className="table table-hover align-middle">

                            <thead className="table-light">
                            <tr>
                                <th>Product Name</th>
                                <th className="text-end">Quantity</th>
                            </tr>
                            </thead>

                            <tbody>
                            {report.items.map((item) => (
                                <tr key={item.id} onClick={() => navigate(`/project04/${item.id}`)}>
                                    <td >
                                        {item.name}
                                    </td>

                                    <td className="text-end">
                      <span className="badge bg-primary">
                        {item.quantity}
                      </span>
                                    </td>
                                </tr>
                            ))}
                            </tbody>

                            <tfoot className="table-light">
                            <tr>
                                <th colSpan="1">Total Quantity</th>
                                <th className="text-end">
                                    {report.totalQuantity}
                                </th>
                            </tr>
                            </tfoot>

                        </table>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default StockSummaryReport;
