import "./SortButtons.css"

export default function SortButtons({ sortProductsDesc, sortProductsAsc, sortProductsAZ }) {

  return (
    <div className="sort-buttons">
      <button type="button" onClick={sortProductsDesc}>Higher To Lower</button>
      <button type="button" onClick={sortProductsAsc}>Lower To Higher</button>
      {/* <button type="button">Lower To Higher</button> */}
      <button type="button" onClick={sortProductsAZ}>A-Z</button>
    </div>
  )
}