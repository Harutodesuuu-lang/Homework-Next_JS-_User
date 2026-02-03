import { productType } from "../../types/productType";
import ProductCard from "../../components/product/product-card";
// import { products } from '../data/product';
import Link from "next/link";

// const BASE_URL = process.env.NEXT_PUBLIC_URL;
// async function loadProduct() {
//   const res = await fetch(`${BASE_URL}/api/v1/products`);
// }

export default async function ProductsPage() {
  // fetch DATA from fake store API
  const res = await fetch("https://fakestoreapi.com/products", {
    cache: "no-store",
  });
  const products: productType[] = await res.json();

  await new Promise((resolve) => setTimeout(resolve, 1000));
  return (
    <main className="">
      <section className="w-full mx-auto my-10">
        <h2 className="font-bold text-[24px] text-blue-700 uppercase text-center">
          Products Page
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
          {/* Render cards */}
          {
            // products.map((product, index) => (
            //   // eslint-disable-next-line react/jsx-key
            //   <ProductCard
            //     key={index}
            //     id={product.id}
            //     title={product.title}
            //     description={product.description}
            //     price={product.price}
            //     image={product.image}
            //     category={product.category}
            //   />

            // ))

            products.map((product, index) => (
              <ProductCard
                key={index}
                id={product.id}
                title={product.title}
                description={product.description}
                price={product.price}
                image={product.image}
                category={product.category}
              />
            ))
          }
        </div>
      </section>
    </main>
  );
}
