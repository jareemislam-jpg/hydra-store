import ShippingHeader from '../components/shipping_components/ShippingHeader';
import ShippingSpecsTable from '../components/shipping_components/ShippingSpecsTable';
import ShippingHighlights from '../components/shipping_components/ShippingHighlights';

export default function Shipping() {
  return (
    <main className="flex-grow max-w-4xl mx-auto px-4 py-12 w-full">
      <ShippingHeader />
      <ShippingSpecsTable />
      <ShippingHighlights />
    </main>
  );
}