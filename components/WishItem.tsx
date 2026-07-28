// *********************
// Role of the component: Single row in the wishlist table
// Name of the component: WishItem.tsx
// Component call: <WishItem id={id} title={title} price={price} image={image} slug={slug} stockAvailabillity={stockAvailabillity} />
// Input parameters: { id: string; title: string; price: number; image: string; slug: string; stockAvailabillity: number; }
// Output: Table row with product image, title, price, stock status and a remove action
// *********************

"use client";

import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";
import { FaTrash } from "react-icons/fa6";
import { useWishlistStore } from "@/app/_zustand/wishlistStore";
import { deleteWishItem } from "@/app/actions";
import StockAvailabillity from "@/components/StockAvailabillity";
import { sanitize } from "@/lib/sanitize";
import { formatPrice } from "@/lib/utils";

const WishItem = ({
  id,
  title,
  price,
  image,
  slug,
  stockAvailabillity,
}: {
  id: string;
  title: string;
  price: number;
  image: string;
  slug: string;
  stockAvailabillity: number;
}) => {
  const { removeFromWishlist } = useWishlistStore();

  const handleRemove = async () => {
    try {
      await deleteWishItem(id);
      removeFromWishlist(id);
      toast.success("Product removed from the wishlist");
    } catch (error) {
      toast.error("Error removing product from the wishlist");
    }
  };

  return (
    <tr>
      <td></td>
      <td>
        <Link href={`/product/${slug}`}>
          <Image
            src={image ? `/${image}` : "/product_placeholder.jpg"}
            width={80}
            height={80}
            alt={sanitize(title) || "Product image"}
            className="h-20 w-20 object-contain mx-auto"
          />
        </Link>
      </td>
      <td>
        <Link
          href={`/product/${slug}`}
          className="font-bold text-herb-900 hover:text-brass"
        >
          {sanitize(title)}
        </Link>
        <p className="text-brass font-black">{formatPrice(price)}</p>
      </td>
      <td>
        <StockAvailabillity stock={stockAvailabillity} inStock={stockAvailabillity} />
      </td>
      <td>
        <button
          type="button"
          onClick={handleRemove}
          className="text-error hover:text-red-700"
        >
          <span className="sr-only">Remove from wishlist</span>
          <FaTrash className="text-xl mx-auto" />
        </button>
      </td>
    </tr>
  );
};

export default WishItem;
