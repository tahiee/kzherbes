// *********************
// Role of the component: Product item component
// Name of the component: ProductItem.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <ProductItem product={product} color={color} />
// Input parameters: { product: Product; color: string; }
// Output: Product item component that contains product image, title, link to the single product page, price, button...
// *********************

import Image from "next/image";
import React from "react";
import Link from "next/link";

import { sanitize } from "@/lib/sanitize";
import { formatPrice } from "@/lib/utils";

const ProductItem = ({
  product,
  color,
}: {
  product: Product;
  color: string;
}) => {
  return (
    <div className="group flex w-full max-w-[320px] flex-col items-center gap-y-3 rounded-2xl border border-herb-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <Link
        href={`/product/${product.slug}`}
        className="relative flex h-[270px] w-full items-center justify-center overflow-hidden rounded-xl bg-herb-50 p-4"
      >
        <span className="absolute right-3 top-3 rounded-full bg-brass px-3 py-1 text-xs font-black uppercase text-herb-900 opacity-0 transition group-hover:opacity-100">
          Quick view
        </span>
        <Image
          src={
            product.mainImage
              ? `/${product.mainImage}`
              : "/product_placeholder.jpg"
          }
          width="0"
          height="0"
          sizes="100vw"
          className="max-h-full w-auto object-contain transition duration-500 group-hover:scale-105"
          alt={sanitize(product?.title) || "Product image"}
        />
      </Link>
      <Link
        href={`/product/${product.slug}`}
        className={
          color === "black"
            ? `text-xl text-herb-900 font-bold mt-2 uppercase text-center`
            : `text-xl text-herb-900 font-bold mt-2 uppercase text-center`
        }
      >
        {sanitize(product.title)}
      </Link>
      <p
        className={
          color === "black"
            ? "text-lg text-brass font-black"
            : "text-lg text-brass font-black"
        }
      >
        {formatPrice(product.price)}
      </p>

      <Link
        href={`/product/${product?.slug}`}
        className="flex justify-center items-center w-full rounded-full uppercase bg-herb-700 px-0 py-3 text-base font-bold text-white shadow-sm transition hover:bg-brass hover:text-herb-900 focus:outline-none focus:ring-2"
      >
        <p>View product</p>
      </Link>
    </div>
  );
};

export default ProductItem;
