import { useRef, useState } from 'react'
import './ProductForm.css'

export default function ProductForm({ onVehicle, editingProduct, onUpdate }) {

  const vehicle = { id: "", model: "", vendor: "", price: "", imageUrl: "" }

  const [product, setProduct] = useState(vehicle);
  const [prevEditing, setPrevEditing] = useState(editingProduct);

  const idCounter = useRef(0);

  if (editingProduct !== prevEditing) {
    setPrevEditing(editingProduct);
    setProduct(editingProduct ?? vehicle);
  }

  const onHandleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    })
  }

  const handleAddButton = (e) => {
    e.preventDefault();

    idCounter.current += 1;

    onVehicle({
      ...product,
      id: idCounter.current
    })
    setProduct(vehicle);
  };

  const handleUpdateButton = () => {
    if (!editingProduct) return;

    onUpdate(product);
  };


  return (
    <div>
      <form className="product-form" onSubmit={handleAddButton}>
        <label>
          model
          <input name="model" value={product.model} onChange={onHandleChange} />
        </label>

        <label>
          vendor
          <input name="vendor" value={product.vendor} onChange={onHandleChange} />
        </label>

        <label>
          price
          <input name="price" value={product.price} onChange={onHandleChange} />
        </label>

        <label>
          imageUrl
          <input name="imageUrl" value={product.imageUrl} onChange={onHandleChange} />
        </label>

        <div className="actions">
          <button type="submit">ADD</button>
          <button type="button" onClick={handleUpdateButton}>UPDATE</button>
        </div>
      </form>
    </div>
  )
}