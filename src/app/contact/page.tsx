export default function ContactPage() {
  return (
    <div className="max-w-3xl rounded-2xl bg-white p-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
        Contact
      </p>

      <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900">
        Contact Us
      </h1>

      <p className="mt-6 leading-7 text-gray-600">
        For product questions, order questions, or general support, please
        contact the merchant directly. Store contact details can be added here
        later.
      </p>

      <div className="mt-8 rounded-xl border border-gray-200 bg-gray-50 p-5">
        <p className="text-sm font-medium text-gray-900">Email</p>
        <p className="mt-1 text-gray-600">support@example.com</p>
      </div>
    </div>
  );
}