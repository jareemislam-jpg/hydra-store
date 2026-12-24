import type { DemoOrder } from "../types/checkout";

// Simulates order submission only. No card details are sent or stored.
export async function submitDemoOrder(order: DemoOrder): Promise<{ orderId: string }> {
  // Acknowledge only the non-payment demo submission; no order data is persisted.
  void order;
  await new Promise((resolve) => window.setTimeout(resolve, 500));
  return { orderId: `HYD-${Date.now().toString().slice(-6)}` };
}
