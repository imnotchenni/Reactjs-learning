import CartButton from "./CartButton";

export default function ProductItem(addToCart) {
  return (
    <div>
      <h3>Sản phẩm</h3>
      <CartButton addtoCart={addToCart} />
    </div>
  );
}
