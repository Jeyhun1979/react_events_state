import ShopCard from "../ShopCard/ShopCard";
import "./CardsView.css";

export default function CardsView({ products }) {
  return (
      <div className="cards-view">
        {products.map((product) => (
          <ShopCard key={product.id} product={product} />
        ))}
      </div>
  );
}
