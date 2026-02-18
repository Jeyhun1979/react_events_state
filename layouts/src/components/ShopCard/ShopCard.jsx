import './ShopCard.css';

export default function ShopCard({ product}) {
    return (
        <div className='shop-card'>
            <h2>{product.name}</h2>
            <div>{product.color}</div>
            <img src={product.img} alt={product.name} className='shop-card__img' />
            <div className='shop-card__footer'>
                <div className='shop-card__price'>${ product.price }</div>
                <button>Add to Cart</button>
            </div>
        </div>
    )
}