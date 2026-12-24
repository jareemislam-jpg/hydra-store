const details = [
  ["Coverage Term", "24 months from the confirmed date of initial delivery."],
  ["What Is Covered", "Manufacturing imperfections, electrical and acoustic driver failures, sensor drift, wireless telemetry flaws, and structural solder defects."],
  ["Resolution Guarantee", "Prompt free replacement with a brand-new unit or full refund if inventory is unavailable."],
  ["What Is Not Covered", "Accidental damage from severe liquid submersion beyond product IP ratings, deliberate structural tampering, and unauthorized third-party teardown."],
  ["Global Warranty", "Honored across all 130+ supported delivery countries with prepaid return shipping labels provided."],
];

function ShieldIcon() {
  return (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

export default function WarrantyScope() {
  return (
    <section className="mb-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-lg bg-blue-100 dark:bg-blue-950/70 p-3 text-blue-600 dark:text-blue-400"><ShieldIcon /></div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Warranty Scope & Eligibility</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Everything you need to know about your coverage.</p>
        </div>
      </div>

      <div className="space-y-5">
        {details.map(([title, description], index) => (
          <div key={title} className={index < details.length - 1 ? "border-b border-gray-100 dark:border-gray-800 pb-4" : ""}>
            <h3 className="mb-1 font-semibold text-gray-800 dark:text-gray-100">{title}</h3>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
