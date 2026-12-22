import { useRef, useState } from 'react'
import './ProductForm.css'


export default function ProductForm({ onVehicle }) {

  const vehicle = { id: "", model: "", vendor: "", price: "", imageUrl: "" }

  const [product, setProduct] = useState(vehicle);

  const idCounter = useRef(0);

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

  return (
    <div>
      <form className="product-form" onSubmit={handleAddButton}>
        <label>
          model
          <input type="text" name="model" onChange={onHandleChange} />
        </label>

        <label>
          vendor
          <input type="text" name="vendor" onChange={onHandleChange} />
        </label>

        <label>
          price
          <input type="number" name="price" onChange={onHandleChange} />
        </label>

        <label>
          imageUrl
          <input type="url" name="imageUrl" onChange={onHandleChange} />
        </label>

        <div className="actions">
          <button type="submit">ADD</button>
          <button type="button">UPDATE</button>
        </div>
      </form>
    </div>
  )
}