const SecondDiv: any = () => {
  return (
    <div className="flex flex-col gap-3 p-5 lg:w-[60%] rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
      <h1 className="text-2xl text-black dark:text-white font-bold">
        🛡 Brand Origin & Manufacturing
      </h1>
      <h6 className="text-gray-500 dark:text-gray-400">
        Engineered and hand-assembled at Hydra Nordic Lab AB, Stockholm, Sweden.
        Built with recycled acoustic beryllium drivers and anodized aerospace
        frame.
      </h6>

      <div className="flex flex-row flex-wrap gap-3">
        <span className="text-blue-600 dark:text-blue-400 font-bold border border-blue-200 dark:border-blue-800 rounded-2xl px-2">
          🕑 Batch Tested & Certified
        </span>
        <span className="text-blue-600 dark:text-blue-400 font-bold border border-blue-200 dark:border-blue-800 rounded-2xl px-2">
          ✓ Zero Waste Facility
        </span>
        <span className="text-blue-600 dark:text-blue-400 font-bold border border-blue-200 dark:border-blue-800 rounded-2xl px-2">
          ^ ISO 14001 Compliant
        </span>
      </div>

      <div className="flex flex-col border border-gray-200 dark:border-gray-700 bg-blue-50 dark:bg-gray-800 p-5 rounded-lg">
        <div className="text-gray-500 dark:text-gray-400 font-bold">
          Authenticity Guarantee
        </div>
        <div className="text-black dark:text-white font-bold">
          SN: HYD-AUDIO-9482-SE
        </div>
      </div>
    </div>
  );
};

export default SecondDiv;