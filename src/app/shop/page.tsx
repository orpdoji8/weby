import { mockProducts } from "@/data/mock-products";
import { ProductGrid } from "@/components/product/ProductGrid";

export default function ShopPage() {
  return (
    <div>
      <section className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
          Shop
        </p>

        <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900">
          All Products
        </h1>

        <p className="mt-4 max-w-2xl text-gray-600">
          Browse a small static product catalog built from mock storefront data.
        </p>
      </section>

      <ProductGrid products={mockProducts} />
    </div>
  );
}
