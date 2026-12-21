import ProductCard from "../custom_components/ProductCard";
import { products } from "../data/products";

export default function Products() {

    return (
        <div>
            <h1>All Products</h1>

            <div className="grid grid-cols-3">
                {
                    products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))
                }
            </div>

        </div>
    );
}