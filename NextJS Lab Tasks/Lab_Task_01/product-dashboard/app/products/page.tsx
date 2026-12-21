import ProductCard from "../custom_components/ProductCard";
import { products } from "../data/products";

export default function Products() {

    return (
        <div>
            <ProductCard product={products[0]} />
        </div>
    );
}