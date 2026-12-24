import WarrantyHeader from "../components/warranty_components/WarrantyHeader";
import WarrantyScope from "../components/warranty_components/WarrantyScope";
import WarrantySteps from "../components/warranty_components/WarrantySteps";
import WarrantySupport from "../components/warranty_components/WarrantySupport";

export default function Warranty() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 px-4 py-10 text-gray-800 dark:text-gray-100 sm:px-6 transition-colors">
      <div className="mx-auto max-w-4xl">
        <WarrantyHeader />
        <WarrantyScope />
        <WarrantySteps />
        <WarrantySupport />
      </div>
    </main>
  );
}
