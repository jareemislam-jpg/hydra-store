import { Link } from "react-router-dom";

export default function CartHeader() {
  return (
    <>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400">
        HYDRA STORE
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        Shopping Cart
      </h1>
      <p className="mt-2 text-slate-500 dark:text-gray-400">
        Review your items before checkout.{" "}
        <Link
          className="font-medium text-cyan-700 dark:text-cyan-400 hover:underline"
          to="/warranty"
        >
          Warranty information
        </Link>
      </p>
    </>
  );
}
