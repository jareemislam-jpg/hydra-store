export default function ShippingHighlights() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">
          Real-Time Tracking
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
          You receive an interactive tracking link via SMS and email as soon as your parcel departs our Stockholm facility.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">
          Secure Signature Delivery
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
          High-value packages require recipient signature upon arrival to guarantee safe and verified handover.
        </p>
      </div>
    </div>
  );
}