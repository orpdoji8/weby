import Link from "next/link";
import { notFound } from "next/navigation";
import { mockProducts } from "@/data/mock-products";
import { formatPrice } from "@/lib/utils";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return mockProducts.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = mockProducts.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <div>
      <Link href="/shop" className="text-sm font-semibold text-gray-700">
        Back to Shop
      </Link>

      <section className="mt-8 grid gap-10 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-8">
        <div className="flex aspect-square items-center justify-center rounded-xl bg-gray-100">
          <span className="text-base text-gray-400">Product Image</span>
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            {product.category}
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            {product.title}
          </h1>

          <p className="mt-4 text-2xl font-semibold text-gray-900">
            {formatPrice(product.price, product.currency)}
          </p>

          <p className="mt-6 leading-7 text-gray-600">
            {product.shortDescription}
          </p>

          <p className="mt-4 text-sm font-medium text-gray-700">
            Condition: {product.condition || "New"}
          </p>

          <button
            type="button"
            disabled
            className="mt-8 w-fit cursor-not-allowed rounded-full bg-gray-300 px-6 py-3 text-sm font-semibold text-gray-600"
          >
            Buy on eBay
          </button>
        </div>
      </section>
    </div>
  );
}
