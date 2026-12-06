import React, {useEffect, useState} from 'react'
import {useGetRestaurantCategoryQuery} from "./restaurantMenuApi.js";
import RestaurantMenuForm from "./RestaurantMenuForm.jsx";

const StepperComponent = () => {
    const [step, setStep] = useState(1);
   const {data:category=[],isLoading, isError}=useGetRestaurantCategoryQuery()
const [activeCategory, setActiveCategory] = useState('');
    useEffect(() => {
        if (category.length > 0) {
            setActiveCategory(category[0].name);
        }
    }, [category]);

    if (isLoading) return <p>Loading categories...</p>;

    if (isError) return <p>Failed to load categories.</p>;

    if (category.length === 0) return <p>No categories found.</p>;
    return (
        <>
            {/* Stepper Header */}
            <div className="d-flex justify-content-between mb-4">
                {category?.map((item, index) => {
                    const stepNumber = index + 1;

                    return (
                        <div
                            key={stepNumber}
                            className="text-center flex-fill"

                        >
                            <div
                                className={`rounded-circle mx-auto mb-2 d-flex
                align-items-center justify-content-center
                ${step === stepNumber
                                    ? "bg-primary text-white"
                                    : "bg-secondary-subtle text-dark"
                                }`}
                                style={{
                                    width: "40px",
                                    height: "40px"
                                }}
                           onClick={()=>{
                               setStep(stepNumber)
                               setActiveCategory(item.name)
                           }} >
                                {stepNumber}
                            </div>

                            <small >{item.name}</small>
                        </div>
                    );
                })}
            </div>

            {/* Step Content */}
            <div className="card p-4">

                    <RestaurantMenuForm category={activeCategory} />


            </div>
        </>
    )
}
export default StepperComponent
