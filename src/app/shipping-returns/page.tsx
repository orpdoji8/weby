export default function ShippingReturnsPage() {
  return (
    <div className="max-w-3xl rounded-2xl bg-white p-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
        Support
      </p>

      <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900">
        Shipping & Returns
      </h1>

      <p className="mt-6 leading-7 text-gray-600">
        Shipping and return details are handled through each product&apos;s eBay
        listing. Before purchasing, customers should review the shipping cost,
        estimated delivery time, return window, and seller terms on eBay.
      </p>

      <p className="mt-4 leading-7 text-gray-600">
        During the MVP stage, this website only displays product information and
        sends customers to eBay for checkout.
      </p>
    </div>
  );
}