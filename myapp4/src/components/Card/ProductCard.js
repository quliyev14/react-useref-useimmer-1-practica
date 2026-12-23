import React from 'react'
import SortButtons from '../Button/SortButtons'
import "./ProductCard.css"

export default function ProductCard({ data, deleteItem, editItem }) {
    if (!data) return (<p>Not found product!</p>)
    return (
        <div>
            <div className="product-card">
                <button
                    className="delete-btn"
                    onClick={() =>
                        deleteItem(data.id)}>
                    X
                </button>
                <button
                    className="edit-btn"
                    onClick={() =>
                        editItem(data.id)}>
                    Edit
                </button>

                <div className="product-image">
                    <img src={data.imageUrl} alt={data.model} />
                </div>

                <div>
                    <p>
                        Id:
                        {data.id}
                    </p>
                    <h2>
                        Model:
                        {data.model}
                    </h2>
                    <p>
                        Vendor:
                        {data.vendor}
                    </p>
                    <p>
                        Price:
                        {data.price}
                    </p>
                </div>
            </div>
        </div>
    )
}