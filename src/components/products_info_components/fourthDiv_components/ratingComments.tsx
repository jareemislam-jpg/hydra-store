const Rating: any = (props: any) => {
  return (
    <div className="flex flex-col gap-2 border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 rounded-2xl">
      <div className="flex flex-row flex-wrap gap-3 justify-start">
        <div className="text-black dark:text-white font-bold">{props.name}</div>
        <div className="text-green-600 dark:text-green-300 bg-green-200 dark:bg-green-950/60 font-bold px-2 rounded-2xl">
          ✓ Verified Buyer
        </div>
        <div className="text-yellow-500 font-bold">★★★★★</div>
      </div>
      <div className="text-gray-700 dark:text-gray-300">{props.review}</div>
    </div>
  );
};

export default Rating;