const steps = [
  ["STEP 01", "Provide Serial No.", "Email support@hydrastore.io with your order number and product serial code found on the chassis."],
  ["STEP 02", "Rapid Diagnostic", "Our Stockholm engineering support team reviews your claim within 48 business hours."],
  ["STEP 03", "Express Replacement", "We dispatch a brand-new replacement via express courier along with a prepaid return satchel."],
];

function CheckIcon() {
  return (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function WarrantySteps() {
  return (
    <section className="mb-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-lg bg-blue-100 dark:bg-blue-950/70 p-3 text-blue-600 dark:text-blue-400"><CheckIcon /></div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">How to Make a Claim</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Follow these three simple steps.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {steps.map(([step, title, description]) => (
          <article key={step} className="rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-5">
            <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{step}</span>
            <h3 className="mb-2 mt-2 font-bold text-gray-900 dark:text-white">{title}</h3>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
