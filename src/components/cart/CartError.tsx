type CartErrorProps = {
  message: string;
};

export default function CartError({ message }: CartErrorProps) {
  return (
    <p
      role="alert"
      className="mt-8 rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/50 p-6 text-rose-700 dark:text-rose-300"
    >
      {message}
    </p>
  );
}
