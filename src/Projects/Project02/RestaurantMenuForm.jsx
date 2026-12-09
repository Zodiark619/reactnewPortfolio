
import React, {useEffect, useMemo, useState} from 'react'
import { useGetRestaurantMenuQuery } from "./restaurantMenuApi.js";
import { useDispatch } from "react-redux"
import {addOrder} from "./restaurantMenuSlice.js";
import {ToDollar, ValidateStringToNumber} from "../../globalProject/utils.js";
const RestaurantMenuForm = ({ category }) => {
    const dispatch = useDispatch();

    const {
        data: menu = [],
        isLoading,
        isError
    } = useGetRestaurantMenuQuery();

    // const filteredMenu = menu.filter(
    //     x => x.categoryName === category
    // );
    const filteredMenu = useMemo(() => {
        return menu.filter(x => x.categoryName === category);
    }, [menu, category]);
    const [quantity, setQuantity] = useState('1');
    const [selectedMenu, setSelectedMenu] = useState("");
    const handleAdd = (menuId) => {
        const selectedItem = filteredMenu.find(
            x => x.id === Number(menuId)
        );

        if (!selectedItem) return;
        const validQuantity = ValidateStringToNumber(quantity);

        if (validQuantity === null) return;
        dispatch(addOrder({
            id: selectedItem.id,
            name: selectedItem.name,
            quantity: validQuantity,
            price: selectedItem.price
        }));

        // setQuantity(1);
    };
    useEffect(() => {
        if (filteredMenu.length > 0) {
            setSelectedMenu(String(filteredMenu[0].id));
        } else {
            setSelectedMenu("");
        }
    }, [ filteredMenu]);
    if (isLoading) return <p>Loading menu...</p>;
    if (isError) return <p>Error loading menu</p>;

    return (
        <div>
            <h5 className="mb-3">{category}</h5>

            <div className="row g-3 align-items-end">

                {/* Menu Dropdown */}
                <div className="col-md-6">
                    <label className="form-label">
                        Select Menu
                    </label>

                    <select
                        className="form-select"
                        value={selectedMenu}
                        onChange={(e) => setSelectedMenu(e.target.value)}
                    >

                        {filteredMenu.map(x => (
                            <option key={x.id} value={x.id}>
                                {x.name} ({ToDollar(x.price)})
                            </option>
                        ))}
                    </select>
                </div>

                {/* Quantity Input */}
                <div className="col-md-3">
                    <label className="form-label">
                        Quantity
                    </label>

                    <input
                        type="number"
                        className="form-control"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                    />
                </div>

                {/* Add Button */}
                <div className="col-md-3">
                    <button
                        className="btn btn-primary w-100"
                        onClick={() => {

                            handleAdd(selectedMenu);
                        }}
                        disabled={!selectedMenu || !Number.isInteger(Number(quantity)) || Number(quantity) <= 0}
                    >
                        Add
                    </button>
                </div>

            </div>
        </div>
    );
};

export default RestaurantMenuForm;
