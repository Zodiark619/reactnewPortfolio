
import React, { useState } from "react";
import { useGetFlazzcardQuery } from "./flazzcardApi.js";

const Project03Page = () => {
    const { data, isLoading, isError } = useGetFlazzcardQuery();
    const [selectedIndex, setSelectedIndex] = useState(null);

    if (isLoading) {
        return <div className="text-center mt-5">
            <div className="spinner-border text-primary" role="status"></div>
            <p>Loading flashcards...</p>
        </div>;
    }

    if (isError) {
        return <div className="alert alert-danger">
            Failed to load flashcards.
        </div>;
    }

    return (
        <div className="container py-5">
            <div className="text-center mb-5">
                <h1 className="fw-bold text-primary">
                    Project 03 - Flazzcard
                </h1>
                <p className="text-muted">
                    Click a flashcard to reveal the answer.
                </p>
            </div>

            <div className="row g-4">
                {data?.map((x) => (
                    <div className="col-12 col-md-6 col-lg-4" key={x.id}>
                        <div
                            className={`card h-100 shadow-sm border-0 ${
                                selectedIndex === x.id
                                    ? "bg-primary text-white"
                                    : "bg-light"
                            }`}
                            style={{
                                cursor: "pointer",
                                minHeight: "180px",
                                transition: "0.3s"
                            }}
                            onClick={() => {
                                setSelectedIndex(
                                    selectedIndex === x.id ? null : x.id
                                );
                            }}
                        >
                            <div className="card-body d-flex flex-column justify-content-center align-items-center text-center p-4">
                                <span className={`badge mb-3 ${
                                    selectedIndex === x.id
                                        ? "bg-light text-primary"
                                        : "bg-primary"
                                }`}>
                                    {selectedIndex === x.id ? "ANSWER" : "QUESTION"}
                                </span>

                                <h5 className="card-title fw-bold">
                                    {selectedIndex === x.id
                                        ? x.answer
                                        : x.question}
                                </h5>

                                <small className={
                                           selectedIndex === x.id
                                               ? "text-white-50 mt-3"
                                               : "text-muted mt-3"
                                       }>
                                    Click to {
                                    selectedIndex === x.id
                                        ? "hide answer"
                                        : "reveal answer"
                                }
                                </small>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Project03Page;
