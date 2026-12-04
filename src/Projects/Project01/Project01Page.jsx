import React from 'react'
import {useGetPizzaMenuQuery} from "./pizzaMenuApi.js";

const Project01Page = () => {
    const {data ,
        isLoading,
        isError,
        error}=useGetPizzaMenuQuery()

    if (isLoading) return <p>Loading pizzas...</p>;

    if (isError) {
        return <p>Error: {error?.message || "Failed to load pizzas"}</p>;
    }
    return (
        <div>
<h1 className={'text-center'}>Project 01 Pizza Menu</h1>
            <div className={'d-flex flex-wrap gap-5 col-6 mx-auto mt-5'}>
                {data?.map(x=> (

                    <div className=
                             {`card ${x.soldOut ? 'bg-secondary text-white opacity-50' : ''}`}
                             style={{width: '18rem'}}  key={x.name}>
                        <img src={`Projects/Project01/${x.photoName}`} className="card-img-top" alt="..."/>
                        <div className="card-body">
                            <p className="card-text">
                                {x.ingredients}
                            </p>
                            <p className="card-text">
                                ${x.price}
                            </p>
                            <p className="card-text">
                                {x.soldOut?'SOLD OUT':null}
                            </p>

                        </div>
                    </div>

                ))}
            </div>
        </div>
    )
}
export default Project01Page
