import ShopItem from "../ShopItem/ShopItem";

export default function ListView({ products }) {
  return (
    <div>
      {products.map((product) => (
        <ShopItem key={product.id} product={product} />
      ))}
    </div>
  );
}
