import SortButtons from './components/Buttons/SortButtons'
import ProductCard from './components/ProductCards/ProductCard'
import ProductForm from './components/ProductForms/ProductForm'
import "./App.css"
import { useState } from 'react'

export default function App() {

  const [products, setProduct] = useState([]);

  //kohnenin uzerine yenini yaziram
  const addProduct = (newProduct) => {
    setProduct([...products, newProduct]);
  };

  const deleteItem = (id) => setProduct(products.filter(p => p.id !== id));

  return (
    <div>
      <SortButtons />
      {products.map((p) => (
        <ProductCard
          key={p.id}
          data={p}
          deleteItem={deleteItem}
        />
      ))}
      <ProductForm onVehicle={addProduct} />
    </div>
  )
}