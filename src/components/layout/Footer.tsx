import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-gray-600 md:flex-row md:items-center md:justify-between">
        <p>© 2026 Weby Storefront. All rights reserved.</p>

        <div className="flex gap-5">
          <Link href="/shipping-returns" className="hover:text-gray-900">
            Shipping & Returns
          </Link>
          <Link href="/contact" className="hover:text-gray-900">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}