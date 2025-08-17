import ProductItem from "./ProductItem";

export default function ProductList(addToCart) {
  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      <ProductItem addtoCart={addToCart} />
    </div>
  );
}
