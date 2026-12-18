import ProductClient from "./ProductClient";
import { products } from "../../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default function ProductPage({ params }) {
  return <ProductClient slug={params.slug} />;
}
