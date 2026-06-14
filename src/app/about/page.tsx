export default function AboutPage() {
  return (
    <div className="max-w-3xl rounded-2xl bg-white p-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
        About
      </p>

      <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900">
        About This Storefront
      </h1>

      <p className="mt-6 leading-7 text-gray-600">
        This storefront is designed to present selected marketplace products in
        a cleaner branded shopping experience. Customers can browse products,
        review details, and complete purchases securely through eBay.
      </p>

      <p className="mt-4 leading-7 text-gray-600">
        The website does not process payments directly during the MVP stage.
        Instead, each product links to its related eBay listing for checkout,
        shipping details, and buyer protection.
      </p>
    </div>
  );
}