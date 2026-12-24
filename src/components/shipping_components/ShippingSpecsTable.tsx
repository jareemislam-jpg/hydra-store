const shippingSpecs = [
  {
    label: 'Standard Delivery',
    value: '5–8 business days • Free on orders over $75 ($8 flat rate below $75)',
  },
  {
    label: 'Express Courier (DHL/FedEx)',
    value: '2–4 business days worldwide • Priority customs clearance with live GPS tracking ($18)',
  },
  {
    label: 'Carbon Neutrality',
    value: '100% of transit emissions offset via verified bio-char & forestry regeneration programs',
  },
  {
    label: 'Fulfillment Speed',
    value: 'Orders placed before 14:00 CET are dispatched the same business day',
  },
  {
    label: 'Customs & Duties',
    value: 'All applicable VAT, import taxes, and duties are prepaid by Hydra for over 130 countries',
  },
];

export default function ShippingSpecsTable() {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 sm:p-8 shadow-sm mb-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xl">
          🚚
        </div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Shipping Methods & Transit Times
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {shippingSpecs.map((spec) => (
              <tr key={spec.label} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                <td className="py-4 pr-4 font-semibold text-gray-500 dark:text-gray-400 w-1/3 align-top">
                  {spec.label}
                </td>
                <td className="py-4 font-medium text-gray-800 dark:text-gray-200">
                  {spec.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}