import React from 'react'
import SortButtons from '../Buttons/SortButtons'
import "./ProductCard.css"

export default function ProductCard({ data, deleteItem }) {

    if (!data) return (<p>Hec bir melumat yoxdur</p>)
    return (
        <div>
            <div className="product-card">
                <button
                    className="delete-btn"
                    onClick={() =>
                        deleteItem(data.id)}>
                    X
                </button>
                <div className="product-image">
                    <img src={data.imageUrl} alt={data.model} />
                </div>

                <div>
                    <p>{data.id}</p>
                    <h2>{data.model}</h2>
                    <p>{data.vendor}</p>
                    <p>{data.price}</p>
                    <p>{data.id}</p>
                </div>
            </div>
        </div>
    )
}