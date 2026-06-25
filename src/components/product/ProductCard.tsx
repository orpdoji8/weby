import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article
      id={product.slug}
      className="group rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="flex aspect-square items-center justify-center rounded-lg bg-gray-100">
        <span className="text-sm text-gray-400">Product Image</span>
      </div>

      <div className="mt-4">
        <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
          {product.category}
        </p>

        <h3 className="mt-1 text-base font-semibold text-gray-900">
          {product.title}
        </h3>

        <p className="mt-2 text-sm text-gray-600">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <p className="font-semibold text-gray-900">
            {formatPrice(product.price, product.currency)}
          </p>

          <Link
            href={`/products/${product.slug}`}
            className="rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-700"
          >
            View Product
          </Link>
        </div>
      </div>
    </article>
  );
}
