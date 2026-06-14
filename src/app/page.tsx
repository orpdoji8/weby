import Link from "next/link";
import { mockProducts } from "@/data/mock-products";
import { ProductGrid } from "@/components/product/ProductGrid";

const featuredProducts = mockProducts.filter((product) => product.isFeatured);

export default function HomePage() {
  return (
    <div>
      <section className="rounded-2xl bg-white px-8 py-16 shadow-sm">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            eBay-integrated storefront
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900 md:text-6xl">
            A cleaner way to browse trusted marketplace products.
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Explore selected products in a branded shopping experience, then
            complete your purchase securely through eBay.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              href="/shop"
              className="rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-700"
            >
              Shop Products
            </Link>

            <Link
              href="/about"
              className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-100"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Featured
            </p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900">
              Featured Products
            </h2>
          </div>

          <Link href="/shop" className="text-sm font-semibold text-gray-700">
            View all
          </Link>
        </div>

        <ProductGrid products={featuredProducts} />
      </section>
    </div>
  );
}