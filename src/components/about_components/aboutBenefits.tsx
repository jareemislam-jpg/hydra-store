const AboutBenefits: any = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:justify-between w-full sm:gap-0 gap-5 border border-gray-300 dark:border-gray-800 p-5 rounded-2xl bg-white dark:bg-gray-900 transition-colors">
      <div className="flex flex-col items-center">
        <span className="text-blue-600 dark:text-blue-400 text-4xl font-bold">130+</span>
        <span className="text-gray-500 dark:text-gray-400 font-bold text-center">Countries Reached</span>
      </div>

      <div className="flex flex-col items-center">
        <span className="text-blue-600 dark:text-blue-400 text-4xl font-bold">99.4%</span>
        <span className="text-gray-500 dark:text-gray-400 font-bold text-center">Satisfaction Rate</span>
      </div>

      <div className="flex flex-col items-center">
        <span className="text-blue-600 dark:text-blue-400 text-4xl font-bold">100%</span>
        <span className="text-gray-500 dark:text-gray-400 font-bold text-center">Carbon Offset Fulfillment</span>
      </div>

      <div className="flex flex-col items-center">
        <span className="text-blue-600 dark:text-blue-400 text-4xl font-bold">24 Mo</span>
        <span className="text-gray-500 dark:text-gray-400 font-bold text-center">Full Replacement Guarantee</span>
      </div>
    </div>
  );
};

export default AboutBenefits;