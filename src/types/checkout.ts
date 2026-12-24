export type PaymentMethod = "card" | "wallet" | "bank" | "cash";

export type DemoOrder = {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  zip: string;
  paymentMethod: PaymentMethod;
};

export type CardDemoFields = {
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
};

export type CheckoutErrors = Partial<Record<keyof DemoOrder | keyof CardDemoFields, string>>;
