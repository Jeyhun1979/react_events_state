import './ShopItem.css';

export default function ShopItem({ product }) {
    return (
        <div className="shop-item">
            <img src={product.img} alt={product.name} className='shop-item__img' />
            <h2>{product.name}</h2>
            <div>{product.color}</div>
            <div className='product-price__item'>$ {product.price}</div>
            <button>Add to Cart</button>
        </div>
    )
}