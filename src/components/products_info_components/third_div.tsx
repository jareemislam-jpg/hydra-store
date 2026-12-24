import TechnicalSpecification from './thirdDiv_components/technicalSpecification';

const ThirdDiv: any = () => {
  return (
    <div className="flex flex-col gap-3 p-5 lg:w-[40%] rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
      <h1 className="text-2xl text-black dark:text-white font-bold">
        🖥 Technical Specifications
      </h1>

      <TechnicalSpecification
        title="Dimensions"
        details="184 * 165 * 78 mm"
      />

      <TechnicalSpecification title="Weight" details="248 grams" />

      <TechnicalSpecification
        title="Materials"
        details="Aerospace Aluminum, Vegan Leather & Beryllium"
      />

      <TechnicalSpecification
        title="Connectivity"
        details="Bluetooth 5.3 Low Latency + 3.5mm Hi-Res Jack"
      />

      <TechnicalSpecification
        title="Battery Life"
        details="45 Hours (Active ANC Enabled)"
      />

      <TechnicalSpecification
        title="Warranty"
        details="2-Year Full Replacement Worldwide"
      />
    </div>
  );
};

export default ThirdDiv;