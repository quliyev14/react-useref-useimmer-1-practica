import SortButtons from './components/Button/SortButtons'
import ProductCard from './components/Card/ProductCard'
import ProductForm from './components/Form/ProductForm'
import "./App.css"
import { useState } from 'react'

export default function App() {

  const [products, setProduct] = useState([]);

  const [editingProduct, setEditingProduct] = useState(null);
  
  //kohnenin uzerine yenini yaziram
  const addProduct = (newProduct) => {
    setProduct([...products, newProduct]);
    setEditingProduct(null);
  };

  const deleteItem = (id) => setProduct(products.filter(p => p.id !== id));

  const editItem = (id) => setEditingProduct(products.find(p => p.id === id));

  const updateProduct = (updatedProduct) => {
    setProduct(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    setEditingProduct(null);
  };

  const sortHigherToLower = () => setProduct([...products].sort((product1, product2) => Number(product2.price) - Number(product1.price)));

  const sortLowerToHigher = () => setProduct([...products].sort((product1, product2) => Number(product1.price) - Number(product2.price)));

  const sortProductsAZ = () => setProduct([...products].sort((a, b) => a.model.localeCompare(b.model)));

  return (
    <div>
      <SortButtons
        sortProductsDesc={sortHigherToLower}
        sortProductsAsc={sortLowerToHigher}
        sortProductsAZ={sortProductsAZ} />
      {products.map((p) => (
        <ProductCard
          key={p.id}
          data={p}
          deleteItem={deleteItem}
          editItem={editItem}
        />
      ))}
      <ProductForm
        onVehicle={addProduct}
        onUpdate={updateProduct}
        editingProduct={editingProduct}
      />
    </div>
  )
}