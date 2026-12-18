import { FC } from "react";
import { Product } from "../models/Product";
import ProductCard from "./ProductCard";

const ProductList: FC<{ title: string; products: Product[] }> = ({ title, products }) => (
  <div className="mx-auto max-w-7xl">
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-8">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-playfair font-bold text-brand-text">
        {title}
      </h2>
    </div>

    <div
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6"
      data-test="product-list-container"
    >
      {products?.map((product) => (
        <ProductCard
          key={product._id}
          _id={product._id}
          category={product.category}
          title={product.title}
          price={product.price}
          images={product.images}
          rating={product.rating}
          discountPercentage={product.discountPercentage}
          stock={product.stock}
        />
      ))}
    </div>
  </div>
);

export default ProductList;
