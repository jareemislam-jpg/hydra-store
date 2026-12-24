const AboutMaterials: any = () => {
  return (
    <div className="flex flex-col w-full bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-300 dark:border-gray-800 gap-3 transition-colors">
      <h1 className="text-3xl text-black dark:text-white font-bold">
        ⭐ Materials & Craft from Stockholm
      </h1>
      <h6 className="text-gray-500 dark:text-gray-400">
        Our Stockholm workshop collaborates directly with Swedish foundries and certified ethical artisans across the Nordic region. By sourcing only conflict-free aerospace alloys, 100% recycled circuit substrate traces, and water-repellent biological coatings, we prove that uncompromising modern luxury can thrive in complete harmony with the planet.
      </h6>

      <div className="flex flex-row flex-wrap justify-between gap-2">
        <span className="text-[12px] text-blue-600 dark:text-blue-400 font-bold bg-blue-50 dark:bg-blue-950/60 rounded-4xl p-2 border border-blue-200 dark:border-blue-800/60">
          100% Recycled Aluminum
        </span>
        <span className="text-[12px] text-blue-600 dark:text-blue-400 font-bold bg-blue-50 dark:bg-blue-950/60 rounded-4xl p-2 border border-blue-200 dark:border-blue-800/60">
          OEKO-TEX Certified Merino Fleece
        </span>
        <span className="text-[12px] text-blue-600 dark:text-blue-400 font-bold bg-blue-50 dark:bg-blue-950/60 rounded-4xl p-2 border border-blue-200 dark:border-blue-800/60">
          Plastic-Free Biodegradable Pulp
        </span>
        <span className="text-[12px] text-blue-600 dark:text-blue-400 font-bold bg-blue-50 dark:bg-blue-950/60 rounded-4xl p-2 border border-blue-200 dark:border-blue-800/60">
          Nordic Eco-Label Compliant
        </span>
      </div>
    </div>
  );
};

export default AboutMaterials;